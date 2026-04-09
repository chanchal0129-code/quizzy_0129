"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FlashcardProps {
  front: string;
  back: string;
}

export function Flashcard({ front, back }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="perspective-1000 w-full max-w-xl aspect-[4/3] cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className={cn(
          "relative w-full h-full text-center transition-all duration-500 preserve-3d",
          isFlipped ? "rotate-y-180" : ""
        )}
      >
        {/* Front */}
        <Card className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-10 border-2 shadow-xl bg-card">
          <p className="text-2xl md:text-3xl font-medium text-center">{front}</p>
          <div className="absolute bottom-6 text-sm text-muted-foreground animate-bounce flex flex-col items-center">
            Tap to flip
          </div>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center p-10 border-2 shadow-xl bg-primary text-primary-foreground">
          <p className="text-2xl md:text-3xl font-medium text-center">{back}</p>
        </Card>
      </div>
    </div>
  );
}
