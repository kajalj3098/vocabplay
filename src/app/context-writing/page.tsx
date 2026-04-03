"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import lessonsData from "@/data/lessons.json";

function ContextContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAppContext();
  
  const lessonId = searchParams?.get("id");
  const [lesson, setLesson] = useState<any>(null);
  const [text, setText] = useState("");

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length > 10) {
      router.push(`/completion?id=${lesson.id}`);
    }
  };

  // Extract word strings
  const wordsToUse = lesson.words.map((w: any) => w.word);
  
  // Highlight words used in the text (very simple match)
  const calculateUsedWords = () => {
    const used = wordsToUse.filter((w: string) => text.toLowerCase().includes(w.toLowerCase()));
    return used;
  };

  const usedWords = calculateUsedWords();

  return (
    <div className="w-full max-w-2xl px-4 py-8 flex flex-col items-center">
      <div className="w-full flex justify-between text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider">
        <span>Context Writing</span>
        <span>Theme: {lesson.theme}</span>
      </div>

      <div className="w-full p-8 rounded-3xl bg-card border border-border shadow-sm mb-6 animate-in fade-in duration-500">
        <h2 className="text-2xl font-bold mb-4">Put it into context ✍️</h2>
        <p className="text-muted-foreground mb-6">
          Write a short paragraph or story. Try to use as many of today's vocabulary words as you can. Your creativity has no limits!
        </p>

        {/* Word Targets Tracker */}
        <div className="flex flex-wrap gap-2 mb-6 p-4 bg-muted/40 rounded-xl">
          {wordsToUse.map((word: string, idx: number) => {
             const isUsed = usedWords.includes(word);
             return (
               <span 
                 key={idx} 
                 className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-300 ${isUsed ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300 border border-green-200 dark:border-green-800' : 'bg-background border border-border text-foreground hover:bg-muted py'}`}
               >
                 {word} {isUsed && "✓"}
               </span>
             );
          })}
        </div>

        <form className="flex flex-col space-y-4 w-full" onSubmit={handleSubmit}>
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Start typing your story about ${lesson.theme}...`}
            className="w-full h-48 p-4 text-lg rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary shadow-inner resize-none font-serif leading-relaxed"
            autoFocus
          />
          <button 
            type="submit"
            disabled={text.trim().length <= 10}
            className="mt-6 p-4 rounded-xl bg-foreground hover:bg-neutral-800 dark:hover:bg-neutral-200 text-background font-semibold disabled:opacity-50 transition-all active:scale-95 shadow-md flex justify-center items-center space-x-2"
          >
            <span>Finish Lesson</span>
            <span>→</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ContextWritingPage() {
  return (
    <Suspense fallback={<div className="mt-20">Loading writing module...</div>}>
      <ContextContent />
    </Suspense>
  );
}
