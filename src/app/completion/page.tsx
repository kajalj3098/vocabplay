"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

function CompletionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, completeLesson, addPoints, updateStreak } = useAppContext();
  
  const lessonId = searchParams?.get("id");
  const [hasProcessed, setHasProcessed] = useState(false);

  useEffect(() => {
    if (!user.level || !lessonId) {
      router.replace("/dashboard");
      return;
    }
    
    // Make sure we only process rewards once
    if (!hasProcessed) {
      // Prompt says Lesson complete -> +10 points
      addPoints(10);
      updateStreak();
      completeLesson(lessonId);
      setHasProcessed(true);
    }
  }, [user, lessonId, hasProcessed, addPoints, updateStreak, completeLesson, router]);

  if (!hasProcessed) return null;

  return (
    <div className="w-full max-w-xl px-4 py-12 flex flex-col items-center text-center animate-in zoom-in duration-500">
      
      <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
        <div className="absolute inset-0 bg-yellow-100 rounded-full animate-ping opacity-75"></div>
        <div className="relative z-10 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg text-5xl">
          🌟
        </div>
      </div>

      <h1 className="text-4xl font-bold tracking-tight mb-4 text-card-foreground">Lesson Completed!</h1>
      <p className="text-xl text-muted-foreground mb-10 max-w-sm">
        Great job putting context behind those words. Quality practice matters.
      </p>

      <div className="flex gap-6 mb-12">
        <div className="flex flex-col items-center p-6 bg-card border border-border shadow-sm rounded-3xl min-w-[120px]">
          <span className="text-3xl mb-2">🎁</span>
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">+10</span>
          <span className="text-sm font-medium text-muted-foreground uppercase mt-1">Points</span>
        </div>
        <div className="flex flex-col items-center p-6 bg-card border border-border shadow-sm rounded-3xl min-w-[120px]">
          <span className="text-3xl mb-2">🔥</span>
          <span className="text-2xl font-bold text-orange-500">+1</span>
          <span className="text-sm font-medium text-muted-foreground uppercase mt-1">Streak</span>
        </div>
      </div>

      <button
        onClick={() => router.push("/dashboard")}
        className="w-full max-w-xs p-5 rounded-2xl bg-primary hover:bg-blue-600 text-white font-bold text-lg shadow-xl shrink-0 transition-transform active:scale-95"
      >
        Return to Dashboard
      </button>
    </div>
  );
}

export default function CompletionPage() {
  return (
    <Suspense fallback={<div className="mt-20">Finishing up...</div>}>
      <CompletionContent />
    </Suspense>
  );
}
