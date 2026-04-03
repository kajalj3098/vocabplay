"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

export default function Home() {
  const router = useRouter();
  const { user, login } = useAppContext();
  const [name, setName] = useState("");

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (user.name) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim());
    }
  };

  // If user is already logged in, wait for redirection
  if (!isMounted || user.name) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full max-w-md animate-in fade-in zoom-in duration-500">
      <div className="w-full bg-card p-10 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-border flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <span className="text-3xl">👋</span>
        </div>
        <h1 className="text-3xl font-bold mb-2 tracking-tight">Welcome to vocabplay.</h1>
        <p className="text-muted-foreground mb-8">Start matching your words with meaningful contexts daily.</p>
        
        <form onSubmit={handleSubmit} className="w-full flex flex-col space-y-4">
          <input
            type="text"
            placeholder="What's your name?"
            className="w-full p-4 rounded-xl border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />
          <button
            type="submit"
            className="w-full bg-primary hover:bg-blue-600 text-white font-medium p-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
          >
            Start Learning
          </button>
        </form>
      </div>
    </div>
  );
}
