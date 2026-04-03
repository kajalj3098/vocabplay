"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Level = "beginner" | "intermediate" | "advanced" | null;

interface UserState {
  name: string;
  level: Level;
  points: number;
  streak: number;
  lastActive: string | null;
  completedLessons: string[]; // Store lesson IDs
}

interface AppContextType {
  user: UserState;
  login: (name: string) => void;
  logout: () => void;
  setLevel: (level: Level) => void;
  addPoints: (points: number) => void;
  completeLesson: (lessonId: string) => void;
  updateStreak: () => void;
}

const defaultState: UserState = {
  name: "",
  level: null,
  points: 0,
  streak: 0,
  lastActive: null,
  completedLessons: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserState>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("vocabplay_user");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check streak logic on load
      const today = new Date().toDateString();
      if (parsed.lastActive && parsed.lastActive !== today) {
        const lastDate = new Date(parsed.lastActive);
        const current = new Date();
        const diffTime = Math.abs(current.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        
        if (diffDays > 1) {
           parsed.streak = 0; // Missed a day
        }
      }
      setUser(parsed);
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage whenever user changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("vocabplay_user", JSON.stringify(user));
    }
  }, [user, isLoaded]);

  const login = (name: string) => setUser({ ...defaultState, name });
  const logout = () => {
    localStorage.removeItem("vocabplay_user");
    setUser(defaultState);
  };
  
  const setLevel = (level: Level) => setUser((prev) => ({ ...prev, level }));
  const addPoints = (points: number) => setUser((prev) => ({ ...prev, points: prev.points + points }));
  
  const completeLesson = (lessonId: string) => {
    setUser((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
    });
  };

  const updateStreak = () => {
    setUser((prev) => {
      const today = new Date().toDateString();
      if (prev.lastActive === today) return prev; // Already played today
      
      return {
        ...prev,
        streak: prev.streak + 1,
        lastActive: today
      };
    });
  };

  return (
    <AppContext.Provider value={{ user, login, logout, setLevel, addPoints, completeLesson, updateStreak }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};
