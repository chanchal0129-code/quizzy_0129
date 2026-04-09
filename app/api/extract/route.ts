import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const name = file.name.toLowerCase();
  let text = "";

  try {
    if (name.endsWith(".txt")) {
      text = buffer.toString("utf-8");
    } else if (name.endsWith(".pdf")) {
      const PDFParser = (await import("pdf2json")).default;
      text = await new Promise<string>((resolve, reject) => {
        const parser = new PDFParser();
        parser.on("pdfParser_dataError", reject);
        parser.on("pdfParser_dataReady", (data) => {
          const pages = data.Pages ?? [];
          const extracted = pages
            .flatMap((p: { Texts: { R: { T: string }[] }[] }) =>
              p.Texts.flatMap((t) => t.R.map((r) => decodeURIComponent(r.T)))
            )
            .join(" ");
          resolve(extracted);
        });
        parser.parseBuffer(buffer);
      });
    } else if (name.endsWith(".docx")) {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      text = result.value;
    } else {
      return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
    }

    return NextResponse.json({ text: text.trim() });
  } catch (err) {
    console.error("Extraction error:", err);
    return NextResponse.json({ error: "Failed to extract text from file" }, { status: 500 });
  }
}
