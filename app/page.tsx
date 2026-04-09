"use client";

import { useRef, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Sidebar } from "@/components/Sidebar";
import { ArrowRight, FileText, LayoutGrid, Loader2, Paperclip, X } from "lucide-react";
import { generateContent } from "@/app/actions";
import { cn } from "@/lib/utils";

export default function Home() {
  const [notes, setNotes] = useState("");
  const [mode, setMode] = useState<"quiz" | "flashcard">("quiz");
  const [fileName, setFileName] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isLoading = extracting || isPending;

  const handleFile = async (file: File) => {
    setExtracting(true);
    setFileName(file.name);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/extract", { method: "POST", body: fd });
      const json = await res.json();
      if (json.text) {
        setNotes(json.text);
      } else {
        alert("Could not extract text from file. Try pasting notes manually.");
        setFileName(null);
      }
    } catch {
      alert("File extraction failed. Please try again.");
      setFileName(null);
    } finally {
      setExtracting(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleGenerate = () => {
    if (!notes.trim()) {
      alert("Please add some notes or upload a file first.");
      return;
    }
    const fd = new FormData();
    fd.append("notes", notes);
    fd.append("mode", mode);
    fd.append("topic", fileName ? fileName : notes.slice(0, 30) + "...");
    startTransition(() => generateContent(fd));
  };

  return (
    <div className="flex bg-[#FAF9F6] min-h-screen dark:bg-background transition-colors duration-300">
      <Sidebar />

      <main className="flex-1 lg:ml-64 flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-6xl font-black mb-4 tracking-tight">Quizzy AI</h1>
          <p className="text-xl text-muted-foreground">Learn any topic with fun</p>
        </div>

        <Card className="w-full max-w-4xl p-2 rounded-[2rem] border-2 shadow-2xl bg-card overflow-hidden">
          <div className="flex flex-col md:flex-row h-full">

            {/* Left: Notes Input / Drop Zone */}
            <div
              className="flex-1 p-6 border-b md:border-b-0 md:border-r-2 border-dashed border-border flex flex-col min-h-[340px]"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-bold text-sm">Your Notes</span>
                </div>
                <div className="flex items-center gap-2">
                  {fileName && (
                    <span className="text-xs text-muted-foreground bg-accent px-2 py-1 rounded-lg flex items-center gap-1 max-w-[140px] truncate">
                      {fileName}
                      <button onClick={() => { setFileName(null); setNotes(""); }}>
                        <X className="w-3 h-3 ml-1 hover:text-destructive" />
                      </button>
                    </span>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 border-2 font-bold text-xs h-8 rounded-lg"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                  >
                    {extracting ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Paperclip className="w-3 h-3" />
                    )}
                    {extracting ? "Reading..." : "Upload File"}
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFile(f);
                      e.target.value = "";
                    }}
                  />
                </div>
              </div>

              <Textarea
                placeholder="Paste your notes here, or drag & drop a PDF / DOCX / TXT file above..."
                className="flex-1 resize-none border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm leading-relaxed placeholder:text-muted-foreground/50 p-2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                disabled={isLoading}
              />

              <p className="text-xs text-muted-foreground mt-2 text-right">
                {notes.length > 0 ? `${notes.length} characters` : "Supports .pdf, .docx, .txt"}
              </p>
            </div>

            {/* Right: Options */}
            <div className="w-full md:w-[320px] p-8 flex flex-col justify-center gap-6 relative">
              <div className="space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">
                    Quiz Size
                  </span>
                  <div className="flex gap-2">
                    {[8, 10, 12].map((v) => (
                      <Button
                        key={v}
                        variant="outline"
                        className="flex-1 border-2 font-bold h-12 hover:border-primary"
                        disabled
                      >
                        {v}
                      </Button>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground ml-1">Fixed at 10 questions</p>
                </div>

                <div className="space-y-3">
                  <Button
                    className={cn(
                      "w-full h-14 text-lg font-bold gap-3 rounded-xl border-2 shadow-md hover:translate-y-[-2px] transition-transform",
                      mode === "quiz" ? "ring-2 ring-primary ring-offset-2" : ""
                    )}
                    variant="default"
                    onClick={() => setMode("quiz")}
                    disabled={isLoading}
                  >
                    <LayoutGrid className="w-5 h-5" /> Quiz
                  </Button>
                  <Button
                    className={cn(
                      "w-full h-14 text-lg font-bold gap-3 rounded-xl border-2 shadow-md hover:translate-y-[-2px] transition-transform",
                      mode === "flashcard" ? "ring-2 ring-primary ring-offset-2" : ""
                    )}
                    variant="outline"
                    onClick={() => setMode("flashcard")}
                    disabled={isLoading}
                  >
                    <FileText className="w-5 h-5" /> Flash card
                  </Button>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <Button
                  size="icon"
                  className="w-14 h-14 rounded-full shadow-lg hover:rotate-12 transition-all"
                  onClick={handleGenerate}
                  disabled={isLoading || !notes.trim()}
                >
                  {isPending ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <ArrowRight className="w-6 h-6" />
                  )}
                </Button>
              </div>

              {isLoading && (
                <p className="text-xs text-center text-muted-foreground animate-pulse">
                  {extracting ? "Extracting text from file..." : "Generating with AI..."}
                </p>
              )}
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
