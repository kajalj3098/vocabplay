"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext, Level } from "@/context/AppContext";
import assessmentData from "@/data/assessment.json";

export default function AssessmentPage() {
  const router = useRouter();
  const { user, setLevel } = useAppContext();
  
  const [mode, setMode] = useState<"intro" | "test">("intro");
  
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [fillValue, setFillValue] = useState("");

  const currentQ = assessmentData[currentIdx];

  const handleManualLevelSet = (level: Level) => {
    setLevel(level);
    router.push("/dashboard");
  };

  const handleNext = (selectedAnswer?: string) => {
    let isCorrect = false;
    
    if (currentQ.type === "fill-in" && selectedAnswer === undefined) {
      // Free text match (case-insensitive)
      if (fillValue.trim().toLowerCase() === currentQ.answer.toLowerCase()) {
        isCorrect = true;
      }
    } else if (selectedAnswer === currentQ.answer) {
      isCorrect = true;
    }

    if (isCorrect) setScore(score + 1);

    if (currentIdx < assessmentData.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setFillValue("");
    } else {
      setCompleted(true);
      finishAssessment(isCorrect ? score + 1 : score);
    }
  };

  const finishAssessment = (finalScore: number) => {
    let finalLevel: Level = "advanced";
    if (finalScore <= 5) finalLevel = "beginner";
    else if (finalScore <= 10) finalLevel = "intermediate";

    setLevel(finalLevel);
  };

  if (mode === "intro") {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-2xl px-4 py-8 animate-in zoom-in duration-500">
        <h1 className="text-3xl lg:text-4xl font-bold mb-4 tracking-tight">Set Your Vocabulary Level</h1>
        <p className="text-muted-foreground text-lg text-center mb-8 max-w-lg">
          Choose a difficulty manually if you already know your proficiency, or take our quick automated placement test!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mb-8">
          <button onClick={() => handleManualLevelSet("beginner")} className="p-6 rounded-2xl bg-card border border-border hover:border-blue-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 text-center transition-all group">
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">🌱</div>
            <h3 className="font-bold text-lg mb-1">Beginner</h3>
            <p className="text-xs text-muted-foreground">Basic daily words</p>
          </button>
          <button onClick={() => handleManualLevelSet("intermediate")} className="p-6 rounded-2xl bg-card border border-border hover:border-emerald-300 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/20 text-center transition-all group">
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">🌿</div>
            <h3 className="font-bold text-lg mb-1">Intermediate</h3>
            <p className="text-xs text-muted-foreground">Work & study words</p>
          </button>
          <button onClick={() => handleManualLevelSet("advanced")} className="p-6 rounded-2xl bg-card border border-border hover:border-purple-300 hover:bg-purple-50/50 dark:hover:bg-purple-900/20 text-center transition-all group">
            <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">👑</div>
            <h3 className="font-bold text-lg mb-1">Advanced</h3>
            <p className="text-xs text-muted-foreground">Complex vocabulary</p>
          </button>
        </div>

        <div className="relative w-full text-center flex items-center justify-center py-4">
           <hr className="w-full border-border" />
           <span className="absolute bg-background px-4 text-sm text-muted-foreground uppercase tracking-wider font-semibold">OR</span>
        </div>

        <button
          onClick={() => setMode("test")}
          className="mt-4 p-5 w-full bg-primary hover:bg-blue-600 text-white font-semibold rounded-2xl shadow-xl transition-all active:scale-[0.98] text-lg flex items-center justify-center space-x-2"
        >
          <span>🎯</span>
          <span>Take Placement Test</span>
        </button>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-lg px-4 py-8 animate-in zoom-in duration-500">
        <div className="glass-card bg-card p-12 rounded-3xl shadow-xl flex flex-col items-center text-center space-y-6">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold">Assessment Complete!</h2>
          <p className="text-muted-foreground text-lg">
            You scored {score} out of {assessmentData.length}.
          </p>
          <div className="py-4 px-6 bg-blue-50 dark:bg-blue-900/40 rounded-2xl border border-blue-100 dark:border-blue-800">
             <p className="text-lg font-medium text-blue-700 dark:text-blue-300">
               Your defined level is <span className="font-bold text-xl uppercase ml-1">{score <= 5 ? "Beginner" : score <= 10 ? "Intermediate" : "Advanced"}</span>
             </p>
          </div>
          <button
            onClick={() => router.push("/dashboard")}
            className="w-full mt-4 bg-primary hover:bg-blue-600 text-white font-medium p-4 rounded-xl shadow-lg transition-transform active:scale-95"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full max-w-2xl px-4 py-8">
      <div className="w-full flex justify-between text-sm text-muted-foreground mb-4 font-medium">
        <span>Question {currentIdx + 1} of {assessmentData.length}</span>
        <span>Vocab Check</span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-12">
        <div 
          className="h-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${((currentIdx) / assessmentData.length) * 100}%` }}
        />
      </div>

      <div className="w-full p-8 rounded-3xl bg-card border border-border shadow-sm mb-8 animate-in slide-in-from-right-8 duration-300">
        <h2 className="text-2xl lg:text-3xl font-semibold mb-8 text-card-foreground">
          {currentQ.question}
        </h2>

        {currentQ.type === "fill-in" ? (
          <form className="flex flex-col space-y-4" onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            <input 
              type="text" 
              value={fillValue}
              onChange={(e) => setFillValue(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full p-4 text-lg rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary shadow-inner"
              autoFocus
            />
            <button 
              type="submit"
              disabled={!fillValue.trim()}
              className="mt-4 p-4 text-center rounded-xl bg-primary text-white font-medium disabled:opacity-50 transition-all"
            >
              Submit Answer
            </button>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQ.options?.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleNext(option)}
                className="p-5 text-left rounded-xl border border-border bg-background hover:border-primary hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all font-medium flex items-center justify-between group"
              >
                <span>{option}</span>
                <span className="opacity-0 group-hover:opacity-100 text-primary transition-opacity">→</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
