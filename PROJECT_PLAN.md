# Vocabplay Implementation Plan & Task Tracker

## Implementation Plan

### Project Setup
- Scaffold a new Next.js project with TypeScript, Tailwind CSS, App Router, and ESLint directly in the current directory.
- Update `globals.css` with a premium aesthetic, soft colors, and modern typography (like Inter/Outfit) to create the requested minimal vibe-coded design with dynamic interactions.

### Context & State Management
- **[NEW]** `src/context/AppContext.tsx` - Provides global app state (User profile, level, points, streaks) using React Context API synced with `localStorage`.

### Mock Data
- **[NEW]** `src/data/lessons.json` - Content for structural daily lessons per level.
- **[NEW]** `src/data/assessment.json` - Predefined Question & Answer test bank for level assessment.

### UI Components
- **[NEW]** `src/components/Navbar.tsx` - Navigation, points, and streak flame badge.
- **[NEW]** `src/components/WordCard.tsx` - Flashcard-like clean UI for daily words.
- **[NEW]** `src/components/PracticeForm.tsx` - Interactive forms for worksheets.
- **[NEW]** `src/components/ResultModal.tsx` - Display scores softly and cleanly upon evaluation completion.
- **[NEW]** `src/components/ProgressBar.tsx` - Track daily lesson progress seamlessly.

### Pages (App Router Flow)
- **[NEW]** `src/app/page.tsx` - Landing & Onboarding page asking for simple user name (local login).
- **[NEW]** `src/app/assessment/page.tsx` - Level assessment test with 10-15 questions and logic-based bucket scoring.
- **[NEW]** `src/app/dashboard/page.tsx` - User dashboard containing streak 🔥, points 💯, and today's lesson link.
- **[NEW]** `src/app/lesson/page.tsx` - Step 1: Learn words interface.
- **[NEW]** `src/app/practice/page.tsx` - Step 2: Practice active worksheet UI.
- **[NEW]** `src/app/context-writing/page.tsx` - Step 3: Themed story/paragraph writing tasks.
- **[NEW]** `src/app/completion/page.tsx` - Step 4: Completion recap to earn points, show score, and update streaks.

---

## Tasks Progress

- [ ] Project Setup
  - [ ] Initialize Next.js project with Tailwind and TypeScript
  - [ ] Set up global UI styles (global.css)
- [ ] Context & State Management
  - [ ] Create AppContext and hooks
  - [ ] Setup `localStorage` sync
- [ ] Mock Data
  - [ ] Create `assessment.json`
  - [ ] Create `lessons.json`
- [ ] UI Components
  - [ ] Create Navbar/Layout
  - [ ] Create WordCard
  - [ ] Create PracticeForm
  - [ ] Create ResultModal
  - [ ] Create ProgressBar
- [ ] Pages
  - [ ] `/` (Onboarding)
  - [ ] `/assessment` (Level Check)
  - [ ] `/dashboard` 
  - [ ] `/lesson` 
  - [ ] `/practice` 
  - [ ] `/context-writing` 
  - [ ] `/completion` 
- [ ] Testing and Visual Checking
