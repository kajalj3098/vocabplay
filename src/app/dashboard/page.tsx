"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import lessonsData from "@/data/lessons.json";

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAppContext();
  const [nextLesson, setNextLesson] = useState<any>(null);

  useEffect(() => {
    if (!user.name) {
      router.replace("/");
      return;
    }

    if (user.level) {
      // Find the next uncompleted lesson for the user's level
      const levelLessons = (lessonsData as any)[user.level] || [];
      const pendingLesson = levelLessons.find(
        (l: any) => !user.completedLessons.includes(l.id)
      );
      
      setNextLesson(pendingLesson);
    }
  }, [user, router]);

  if (!user.name) return null;

  return (
    <div className="w-full max-w-4xl px-4 py-8 flex flex-col space-y-12 animate-in fade-in duration-500">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">Hello, {user.name}!</h1>
          <p className="text-muted-foreground text-lg">Ready to expand your vocabulary today?</p>
        </div>
        <div className="inline-flex rounded-2xl bg-primary/10 text-primary px-4 py-2 font-medium capitalize h-fit">
          {user.level} Level
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border p-6 rounded-3xl flex flex-col items-center justify-center space-y-2 shadow-sm transition-transform hover:scale-[1.02]">
          <span className="text-4xl mb-2 group-hover:animate-bounce">🔥</span>
          <span className="text-3xl font-bold">{user.streak}</span>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Day Streak</span>
        </div>
        
        <div className="bg-card border border-border p-6 rounded-3xl flex flex-col items-center justify-center space-y-2 shadow-sm transition-transform hover:scale-[1.02]">
          <span className="text-4xl mb-2">✨</span>
          <span className="text-3xl font-bold">{user.points}</span>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Points</span>
        </div>

        <div className="bg-card border border-border p-6 rounded-3xl flex flex-col items-center justify-center space-y-2 shadow-sm transition-transform hover:scale-[1.02] col-span-2 md:col-span-1">
          <span className="text-4xl mb-2">📚</span>
          <span className="text-3xl font-bold">{user.completedLessons.length}</span>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Lessons Done</span>
        </div>
      </div>

      {/* Today's Goal */}
      <div className="bg-blue-600 dark:bg-blue-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-lg">
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between space-y-6 md:space-y-0">
          <div className="flex-1 pr-4">
            {!user.level ? (
               <>
                 <h3 className="text-3xl font-bold mb-4">Set Your Starting Level</h3>
                 <p className="text-blue-50 max-w-md">
                   You haven't defined your vocabulary level yet. Pick a level manually or let our quiz place you correctly to unlock your daily lessons!
                 </p>
               </>
            ) : (
               <>
                 <h2 className="text-xl text-blue-100 font-medium mb-1">Today's Mission</h2>
                 {nextLesson ? (
                   <>
                     <h3 className="text-3xl font-bold mb-4">{nextLesson.title}</h3>
                     <p className="text-blue-50 max-w-md">
                       Learn {nextLesson.words.length} new words in the theme of <strong>{nextLesson.theme}</strong> and practice them in real contexts.
                     </p>
                   </>
                 ) : (
                   <>
                     <h3 className="text-3xl font-bold mb-4">All Caught Up!</h3>
                     <p className="text-blue-50 max-w-md">
                       You have completed all available lessons for your level. Check back later!
                     </p>
                   </>
                 )}
               </>
            )}
          </div>
          
          {!user.level ? (
            <Link 
              href="/assessment"
              className="px-8 py-4 bg-white text-blue-700 hover:bg-neutral-50 rounded-2xl font-bold text-lg shadow-md hover:shadow-xl transition-all active:scale-95 whitespace-nowrap"
            >
              Set Level
            </Link>
          ) : (
            nextLesson && (
              <Link 
                href={`/lesson?id=${nextLesson.id}`}
                className="px-8 py-4 bg-white text-blue-700 hover:bg-neutral-50 rounded-2xl font-bold text-lg shadow-md hover:shadow-xl transition-all active:scale-95 whitespace-nowrap"
              >
                Start Lesson
              </Link>
            )
          )}
        </div>
      </div>
      
    </div>
  );
}
