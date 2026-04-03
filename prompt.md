# 📘 Vocabulary Learning App (Vibe Coded) – Product & Tech Spec

## 🧠 Vision

Build a clean, aesthetic, and highly engaging vocabulary learning app inspired by modern UI (like thevocabulary.app), focused on **daily improvement, streaks, and contextual learning**.

---

## 🎯 Core Goals

* Improve user's vocabulary through structured lessons
* Make learning **contextual (sentence + story based)**
* Keep users engaged with **streaks, points, and progress tracking**
* Provide **level-based learning paths**

---

## 👤 User Flow

### 1. Onboarding

* Simple Login / Logout (no backend → localStorage/session based)
* Ask user name

### 2. Level Assessment Test

Purpose: Detect vocabulary level

#### Structure:

* 10–15 questions
* Types:

  * MCQ (word meaning)
  * Fill in the blanks
  * Synonym matching

#### Scoring:

* 0–5 → Beginner
* 6–10 → Intermediate
* 11–15 → Advanced

👉 **Who checks this?**

* Logic-based scoring (frontend only)
* Predefined correct answers in JSON

---

### 3. Dashboard

* Daily streak 🔥
* Points 💯
* Today's lesson
* Progress bar

---

### 4. Daily Lessons

#### Suggested Words Per Day:

* Beginner → 10 words
* Intermediate → 15–20 words
* Advanced → 20–30 words

👉 Your idea (10-20-30) is perfect ✔️

---

## 📚 Lesson Structure

### Step 1: Learn Words

Each word includes:

* Word
* Meaning
* Explanation
* Example sentence
* Optional hint

---

### Step 2: Practice (Worksheet)

#### Types:

* Fill in the blanks
* Match words
* Write your own sentence
* Short paragraph / story

---

### Step 3: Context Writing

Example:
Theme: **Emotions (20–30 words)**

Tasks:

* Write a short story using at least 5 words
* Write a paragraph

---

### Step 4: Completion

* Earn points
* Update streak

---

## 🔥 Streak System

### Rules:

* Complete at least 1 lesson per day → streak +1
* Miss a day → streak resets

### Optional:

* Grace day (optional future feature)

---

## 🏆 Points System

* Lesson complete → +10 points
* Perfect score → +5 bonus
* Streak milestones → bonus points

---

## 🧾 Data Structure (JSON-based)

### Example:

```json
{
  "level": "beginner",
  "lessons": [
    {
      "id": 1,
      "theme": "emotions",
      "words": [
        {
          "word": "happy",
          "meaning": "feeling joy",
          "example": "She felt happy today",
          "hint": "opposite of sad"
        }
      ]
    }
  ]
}
```

---

## 🎨 UI/UX Design

### Design Style

* Minimal
* Soft colors (pastel / dark mode optional)
* Rounded cards
* Clean typography

### Pages:

#### 1. Home / Dashboard

* Streak counter 🔥
* Today's goal
* Continue button

#### 2. Lesson Page

* Card-based UI
* Swipe or next button

#### 3. Practice Page

* Interactive inputs

#### 4. Result Page

* Score
* Feedback

---

## 🧩 Key Components

* Navbar
* Progress bar
* Streak badge
* Word card
* Practice form
* Result modal

---

## ⚙️ Tech Stack

* Next.js (SSR)
* TypeScript
* Tailwind CSS
* LocalStorage (for persistence)

---

## 📦 State Management

Simple approach:

* React Context API

---

## 💾 Storage (No Backend)

Store in localStorage:

* User info
* Level
* Progress
* Streak
* Points

---

## 🤖 Answer Evaluation

### Level Test:

* Hardcoded answers → auto scoring

### Practice:

* Exact match OR simple keyword match
* Writing tasks → no strict checking (just completion-based)

---

## 🚀 Future Improvements

* Add backend (DB + auth)
* AI evaluation for writing
* Daily reminders
* Leaderboard
* Social sharing

---

## 💡 Bonus Ideas (High Impact)

* “Word of the Day”
* Voice pronunciation
* Save difficult words
* Revision mode

---

## 🧪 MVP Scope (Keep It Simple)

* Login (local)
* Level test
* Daily lessons
* Streak system
* Points system

---

## 🏁 Final Note

Focus on:

* Smooth UX
* Clean UI
* Fast interaction

This is a **perfect vibe-coded project** and also very useful for real users 🔥
