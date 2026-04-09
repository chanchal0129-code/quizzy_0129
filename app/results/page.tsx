"use client";

import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ScoreCircle } from "@/components/ScoreCircle";
import { CheckCircle2, Home, RotateCcw, XCircle } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { useSearchParams } from "next/navigation";
import type { QuizItem } from "@/lib/ai";
import { Skeleton } from "@/components/ui/skeleton";

type ResultsData = {
  score: number;
  total: number;
  questions: QuizItem[];
  answers: (number | null)[];
};

const DEFAULT: ResultsData = {
  score: 8,
  total: 10,
  questions: [
    {
      question: "What is the capital of France?",
      options: ["A. London", "B. Paris", "C. Berlin", "D. Madrid"],
      correctIndex: 1,
      explanation: "Paris is the capital of France.",
    },
    {
      question: "Which planet is the Red Planet?",
      options: ["A. Venus", "B. Jupiter", "C. Mars", "D. Saturn"],
      correctIndex: 2,
      explanation: "Mars is called the Red Planet.",
    },
  ],
  answers: [1, 2],
};

function ResultsContent() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<ResultsData | null>(null);

  useEffect(() => {
    const raw = searchParams.get("data");
    if (raw) {
      try {
        setData(JSON.parse(decodeURIComponent(raw)));
      } catch {
        setData(DEFAULT);
      }
    } else {
      setData(DEFAULT);
    }
  }, [searchParams]);

  if (!data) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col items-center p-12 gap-10">
        <Skeleton className="h-10 w-32 rounded-xl self-start" />
        <Skeleton className="w-64 h-64 rounded-full" />
        <div className="space-y-4 w-full max-w-2xl">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  const quizUrl = data.questions.length > 0
    ? `/quiz?data=${encodeURIComponent(JSON.stringify(data.questions))}`
    : "/quiz";

  const getMessage = () => {
    const pct = data.score / data.total;
    if (pct >= 0.8) return "🎉 Excellent work!";
    if (pct >= 0.5) return "👍 Good effort — keep going!";
    return "📚 Keep studying — you've got this!";
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-background p-6 md:p-12 flex flex-col items-center">
      <header className="max-w-4xl w-full mb-12 flex">
        <Link href="/">
          <Button variant="outline" className="gap-2 font-bold border-2 rounded-xl">
            <Home className="w-4 h-4" /> Home
          </Button>
        </Link>
      </header>

      <main className="max-w-2xl w-full space-y-12">
        <div className="flex flex-col items-center space-y-6">
          <ScoreCircle score={data.score} total={data.total} />
          <p className="text-xl font-medium text-muted-foreground">{getMessage()}</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold uppercase tracking-widest text-muted-foreground text-center mb-6">
            Review
          </h3>
          {data.questions.map((q, i) => {
            const isCorrect = data.answers[i] === q.correctIndex;
            return (
              <Card key={i} className="p-6 border-2 flex items-start gap-4 rounded-2xl">
                <div className="mt-1 shrink-0">
                  {isCorrect
                    ? <CheckCircle2 className="text-green-500 w-6 h-6" />
                    : <XCircle className="text-destructive w-6 h-6" />
                  }
                </div>
                <div className="flex-1 space-y-2">
                  <p className="font-semibold text-base">{q.question}</p>
                  <div className="bg-primary/5 p-3 rounded-lg border border-primary/10 text-sm">
                    <span className="text-muted-foreground font-medium">Correct: </span>
                    <span className="font-bold">{q.options[q.correctIndex]}</span>
                    {!isCorrect && data.answers[i] !== null && (
                      <span className="block text-destructive mt-1">
                        Your answer: {q.options[data.answers[i]!]}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground italic">{q.explanation}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex justify-center pt-8">
          <Link href={quizUrl}>
            <Button className="h-16 px-12 text-xl font-black gap-3 rounded-2xl shadow-xl hover:scale-105 transition-transform">
              <RotateCcw className="w-6 h-6" /> Retry Quiz
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col items-center p-12 gap-10">
        <Skeleton className="h-10 w-32 rounded-xl self-start" />
        <Skeleton className="w-64 h-64 rounded-full" />
        <div className="space-y-4 w-full max-w-2xl">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
