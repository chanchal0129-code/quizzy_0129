"use client";

import { Suspense, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Flashcard } from "@/components/Flashcard";
import { ArrowLeft, ArrowRight, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { FlashcardItem } from "@/lib/ai";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

const DEFAULT_CARDS: FlashcardItem[] = [
  { front: "Capital of France", back: "Paris" },
  { front: "Red Planet", back: "Mars" },
  { front: "Hydrogen Atomic Number", back: "1" },
  { front: "Largest Ocean", back: "Pacific" },
  { front: "Speed of Light", back: "299,792,458 m/s" },
];

function FlashcardContent() {
  const searchParams = useSearchParams();
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = searchParams.get("data");
    if (raw) {
      try {
        const parsed = JSON.parse(decodeURIComponent(raw)) as FlashcardItem[];
        setCards(parsed);
      } catch {
        setCards(DEFAULT_CARDS);
      }
    } else {
      setCards(DEFAULT_CARDS);
    }
    setLoaded(true);
  }, [searchParams]);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col items-center justify-center p-6 gap-8">
        <Skeleton className="h-12 w-full max-w-5xl rounded-xl" />
        <Skeleton className="w-full max-w-lg aspect-[4/5] rounded-[2.5rem]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col p-6 md:p-12">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <X className="w-6 h-6" />
            </Button>
          </Link>
          <div className="flex gap-1 flex-wrap">
            {cards.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all border-2",
                  currentIdx === i
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground hover:border-primary/50"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
        <Link href="/quiz">
          <Button variant="outline" className="gap-2 border-2 font-bold">
            <RefreshCw className="w-4 h-4" /> switch quiz
          </Button>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center gap-8">
        <div className="hidden lg:block w-48 h-64 bg-card/20 border-2 border-dashed rounded-3xl opacity-50 rotate-[-10deg] translate-x-12 scale-90" />
        {cards.length > 0 && (
          <Flashcard front={cards[currentIdx].front} back={cards[currentIdx].back} key={currentIdx} />
        )}
        <div className="hidden lg:block w-48 h-64 bg-card/20 border-2 border-dashed rounded-3xl opacity-50 rotate-[10deg] -translate-x-12 scale-90" />
      </main>

      <footer className="max-w-xl w-full mx-auto flex justify-between mt-12 pb-8">
        <Button
          variant="outline"
          className="h-14 px-8 border-2 font-bold gap-2 rounded-xl"
          onClick={() => setCurrentIdx(currentIdx - 1)}
          disabled={currentIdx === 0}
        >
          <ArrowLeft className="w-5 h-5" /> Prev
        </Button>
        <Button
          variant="outline"
          className="h-14 px-8 border-2 font-bold gap-2 rounded-xl shadow-md border-primary text-primary hover:bg-primary/5"
          onClick={() => setCurrentIdx(currentIdx + 1)}
          disabled={currentIdx === cards.length - 1}
        >
          Next <ArrowRight className="w-5 h-5" />
        </Button>
      </footer>
    </div>
  );
}

export default function FlashcardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col items-center justify-center p-6 gap-8">
        <Skeleton className="h-12 w-full max-w-5xl rounded-xl" />
        <Skeleton className="w-full max-w-lg aspect-[4/5] rounded-[2.5rem]" />
      </div>
    }>
      <FlashcardContent />
    </Suspense>
  );
}
