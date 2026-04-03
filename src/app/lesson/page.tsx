"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import lessonsData from "@/data/lessons.json";

function LessonContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAppContext();
  
  const lessonId = searchParams?.get("id");
  const [lesson, setLesson] = useState<any>(null);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (!user.level || !lessonId) {
      router.replace("/dashboard");
      return;
    }
    
    const levelLessons = (lessonsData as any)[user.level] || [];
    const found = levelLessons.find((l: any) => l.id === lessonId);
    
    if (!found) {
      router.replace("/dashboard");
    } else {
      setLesson(found);
    }
  }, [user, lessonId, router]);

  if (!lesson) return null;

  const currentWord = lesson.words[wordIdx];
  const isLastWord = wordIdx === lesson.words.length - 1;

  const handleNext = () => {
    if (!isLastWord) {
      setWordIdx(wordIdx + 1);
    } else {
      // Proceed to Step 2: Practice
      router.push(`/practice?id=${lesson.id}`);
    }
  };

  return (
    <div className="w-full max-w-xl px-4 py-8 flex flex-col items-center">
      <div className="w-full flex justify-between text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider">
        <span>Learn Words</span>
        <span>{wordIdx + 1} / {lesson.words.length}</span>
      </div>

      <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-12">
        <div 
          className="h-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${((wordIdx + 1) / lesson.words.length) * 100}%` }}
        />
      </div>

      {/* Word Card */}
      <div 
        key={wordIdx} 
        className="w-full min-h-[400px] bg-card border border-border shadow-md rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center text-center relative animate-in slide-in-from-right-8 fade-in duration-300"
      >
        <span className="text-5xl lg:text-7xl font-bold tracking-tight text-primary mb-6 capitalize">{currentWord.word}</span>
        
        <p className="text-xl lg:text-2xl font-medium text-foreground mb-8">
          {currentWord.meaning}
        </p>

        <div className="w-full p-4 md:p-6 bg-muted/50 rounded-2xl border border-muted flex flex-col items-center">
          <span className="text-xs uppercase text-muted-foreground font-bold tracking-widest mb-2">Example</span>
          <p className="text-lg italic text-foreground opacity-90 text-center">
            "{currentWord.example}"
          </p>
        </div>

        {currentWord.hint && (
          <p className="mt-8 text-sm text-muted-foreground">
            💡 <span className="font-medium">Hint:</span> {currentWord.hint}
          </p>
        )}
      </div>

      <button
        onClick={handleNext}
        className="w-full mt-10 p-5 rounded-2xl bg-foreground text-background font-semibold text-lg shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
      >
        {isLastWord ? "Let's Practice" : "Next Word"}
      </button>
    </div>
  );
}

export default function LessonPage() {
  return (
    <Suspense fallback={<div className="mt-20">Loading lesson...</div>}>
      <LessonContent />
    </Suspense>
  );
}
