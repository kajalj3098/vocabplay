"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import lessonsData from "@/data/lessons.json";

function PracticeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAppContext();
  
  const lessonId = searchParams?.get("id");
  const [lesson, setLesson] = useState<any>(null);
  const [qIdx, setQIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!user.level || !lessonId) {
      router.replace("/dashboard");
      return;
    }
    
    const levelLessons = (lessonsData as any)[user.level] || [];
    const found = levelLessons.find((l: any) => l.id === lessonId);
    
    if (!found || !found.practice) {
      router.replace("/dashboard");
    } else {
      setLesson(found);
    }
  }, [user, lessonId, router]);

  if (!lesson) return null;

  const currentQ = lesson.practice[qIdx];
  const isLast = qIdx === lesson.practice.length - 1;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    
    // Simple keyword match
    if (answer.trim().toLowerCase() === currentQ.answer.toLowerCase()) {
      if (!isLast) {
        setQIdx(qIdx + 1);
        setAnswer("");
      } else {
        router.push(`/context-writing?id=${lesson.id}`);
      }
    } else {
      setErrorMsg("Not quite right. Try again!");
    }
  };

  return (
    <div className="w-full max-w-xl px-4 py-8 flex flex-col items-center">
      <div className="w-full flex justify-between text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider">
        <span>Worksheet Practice</span>
        <span>{qIdx + 1} / {lesson.practice.length}</span>
      </div>

      {/* Word Bank */}
      <div className="w-full mb-8 flex flex-wrap gap-2 justify-center p-4 bg-muted/60 rounded-2xl border border-border">
         <span className="text-xs uppercase text-muted-foreground font-bold w-full text-center mb-1">Word Bank</span>
         {lesson.words.map((w: any, idx: number) => (
           <span key={idx} className="bg-background px-3 py-1 rounded-lg text-sm border border-border shadow-sm font-medium">
             {w.word}
           </span>
         ))}
      </div>

      <div className="w-full p-8 md:p-12 rounded-3xl bg-card border border-border shadow-sm mb-8 animate-in slide-in-from-right-8 duration-300">
        <h2 className="text-2xl font-semibold mb-8 text-card-foreground leading-relaxed text-center">
          {currentQ.question.split('____').map((part: string, index: number, arr: string[]) => (
            <span key={index}>
              {part}
              {index < arr.length - 1 && <span className="inline-block w-20 border-b-2 border-primary mx-2"></span>}
            </span>
          ))}
        </h2>

        <form className="flex flex-col space-y-4 w-full" onSubmit={handleSubmit}>
          <input 
            type="text" 
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              setErrorMsg("");
            }}
            placeholder="Type the missing word..."
            className="w-full p-4 text-center text-xl font-bold tracking-wide rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary shadow-inner transition-all"
            autoFocus
          />
          {errorMsg && (
            <p className="text-red-500 font-medium text-center animate-pulse">{errorMsg}</p>
          )}
          <button 
            type="submit"
            disabled={!answer.trim()}
            className="mt-6 p-4 rounded-xl bg-primary hover:bg-blue-600 text-white font-medium disabled:opacity-50 transition-all active:scale-95 shadow-md"
          >
            Check Answer
          </button>
        </form>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="mt-20">Loading practice...</div>}>
      <PracticeContent />
    </Suspense>
  );
}
