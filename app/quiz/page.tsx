"use client";

import { Suspense, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QuizQuestion } from "@/components/QuizQuestion";
import { ArrowLeft, ArrowRight, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { QuizItem } from "@/lib/ai";
import { Skeleton } from "@/components/ui/skeleton";

const DEFAULT_QUESTIONS: QuizItem[] = [
  {
    question: "What is the capital of France?",
    options: ["A. London", "B. Paris", "C. Berlin", "D. Madrid"],
    correctIndex: 1,
    explanation: "Paris is the capital and largest city of France.",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["A. Venus", "B. Jupiter", "C. Mars", "D. Saturn"],
    correctIndex: 2,
    explanation: "Mars appears red due to iron oxide on its surface.",
  },
];

function QuizContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = searchParams.get("data");
    if (raw) {
      try {
        const parsed = JSON.parse(decodeURIComponent(raw)) as QuizItem[];
        setQuestions(parsed);
        setSelectedAnswers(new Array(parsed.length).fill(null));
      } catch {
        setQuestions(DEFAULT_QUESTIONS);
        setSelectedAnswers(new Array(DEFAULT_QUESTIONS.length).fill(null));
      }
    } else {
      setQuestions(DEFAULT_QUESTIONS);
      setSelectedAnswers(new Array(DEFAULT_QUESTIONS.length).fill(null));
    }
    setLoaded(true);
  }, [searchParams]);

  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col p-6 md:p-12 gap-8">
        <Skeleton className="h-12 w-full max-w-5xl mx-auto rounded-xl" />
        <Skeleton className="h-64 w-full max-w-3xl mx-auto rounded-2xl" />
        <div className="grid grid-cols-2 gap-4 max-w-3xl mx-auto w-full">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      </div>
    );
  }

  const handleFinish = () => {
    const score = selectedAnswers.filter((a, i) => a === questions[i].correctIndex).length;
    const resultsData = { score, total: questions.length, questions, answers: selectedAnswers };
    router.push(`/results?data=${encodeURIComponent(JSON.stringify(resultsData))}`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col p-6 md:p-12">
      <header className="max-w-4xl w-full mx-auto flex items-center gap-6 mb-12">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <X className="w-6 h-6" />
          </Button>
        </Link>
        <div className="flex-1 space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-sm font-bold text-muted-foreground">Progress</span>
            <span className="text-sm font-bold">{currentIdx + 1} / {questions.length}</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>
        <Link href="/flashcard">
          <Button variant="outline" className="gap-2 border-2 font-bold hidden sm:flex">
            <RefreshCw className="w-4 h-4" /> switch flash
          </Button>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center">
        {questions.length > 0 && (
          <QuizQuestion
            question={questions[currentIdx].question}
            options={questions[currentIdx].options}
            selectedOption={selectedAnswers[currentIdx]}
            onSelect={(idx) => {
              const updated = [...selectedAnswers];
              updated[currentIdx] = idx;
              setSelectedAnswers(updated);
            }}
          />
        )}
      </main>

      <footer className="max-w-4xl w-full mx-auto flex justify-between mt-12">
        <Button
          variant="outline"
          className="h-14 px-8 border-2 font-bold gap-2 rounded-xl"
          onClick={() => setCurrentIdx(currentIdx - 1)}
          disabled={currentIdx === 0}
        >
          <ArrowLeft className="w-5 h-5" /> Previous
        </Button>
        <Button
          className="h-14 px-12 border-2 font-bold gap-2 rounded-xl text-lg shadow-lg"
          onClick={() =>
            currentIdx === questions.length - 1 ? handleFinish() : setCurrentIdx(currentIdx + 1)
          }
        >
          {currentIdx === questions.length - 1 ? "Finish" : "Next"} <ArrowRight className="w-5 h-5" />
        </Button>
      </footer>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-background flex flex-col p-6 md:p-12 gap-8">
        <Skeleton className="h-12 w-full max-w-5xl mx-auto rounded-xl" />
        <Skeleton className="h-64 w-full max-w-3xl mx-auto rounded-2xl" />
        <div className="grid grid-cols-2 gap-4 max-w-3xl mx-auto w-full">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      </div>
    }>
      <QuizContent />
    </Suspense>
  );
}
