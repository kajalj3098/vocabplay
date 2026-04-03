"use client";

import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export default function Navbar() {
  const { user } = useAppContext();

  return (
    <nav className="w-full flex items-center justify-between p-4 px-6 md:px-12 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-border sticky top-0 z-50">
      <Link href="/" className="text-xl font-bold tracking-tight text-primary hover:opacity-80 transition-opacity">
        vocabplay.
      </Link>
      
      {user.name && (
        <>
          <div className="hidden md:flex items-center space-x-8 font-medium text-sm text-muted-foreground absolute left-1/2 -translate-x-1/2">
            <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
            <Link href="/assessment" className="hover:text-foreground transition-colors">Assessment Level</Link>
          </div>

          <div className="flex items-center space-x-6 text-sm font-medium">
            <div className="flex items-center space-x-1 cursor-default" title="Daily Streak">
              <span className="text-orange-500 text-lg">🔥</span>
              <span>{user.streak}</span>
            </div>
            <div className="flex items-center space-x-1 cursor-default" title="Points">
              <span className="text-indigo-500 text-lg">✨</span>
              <span>{user.points}</span>
            </div>
            <div className="hidden sm:block truncate max-w-[100px] opacity-70">
              {user.name}
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
