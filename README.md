# React Revision Tasks & Mega Dashboard 🚀

Welcome to my **ReactJS Practical Assignment** repository. This project showcases a journey from basic React fundamentals to a complex, real-time authenticated dashboard application.

## 🛠️ Tech Stack
- **Core:** React 18, Vite
- **State Management:** Context API (Theme & Auth)
- **Routing:** React Router DOM v6
- **Styling:** Tailwind CSS, Styled Components
- **API:** FakeStore API, Official Joke API

---

## 📈 Project Progression (Task Levels)

This project is structured into levels, following the assignment requirements:

### Level 1 & 2: Fundamentals & State
- **Task 1: StudentCard Playground**: Component-based layout with props and `.map()` rendering.
- **Task 2: Emoji Counter**: Interactive state management with reset logic and limits.
- **Task 3: Mini Signup Form**: Controlled components with real-time data display.
- **Task 4: Todo App**: Full CRUD functionality with task completion tracking.

### Level 3 & 4: Composition & Data Fetching
- **Task 5: Layout Composition**: Advanced use of `children` prop for reusable Header/Footer/Sidebar.
- **Task 6: Product Card Generator**: Reusable cards with dynamic stock status logic.
- **Task 7: Fake Store Viewer**: Robust `useEffect` data fetching with Loading and Error states.
- **Task 8: Random Joke Generator**: Asynchronous API integration for instant humor.

### Level 5 & 6: Routing & Context
- **Task 9: Mini Portfolio SPA**: A multi-page experience with Home, About, Projects, and Contact pages.
  - **Bonus:** Custom 404 Page and an **Isolated Path Emulator** using `MemoryRouter`.
- **Task 10: Theme Switcher App**: Global light/dark mode implementation using **Context API** (zero prop drilling).

### Level 7: Multi-Styling
- **Task 11: Styling Challenge**: Demonstration of multiple styling methodologies including Tailwind CSS and Styled Components within the same app.

---

## 🏆 Final Mega Project: React Dashboard Application
A production-ready dashboard that integrates all learned concepts into a single cohesive experience.

### Key Features:
- **Fake Authentication**: Secure login/signup flow managed via global `AuthContext`.
- **Live Marketplace Analytics**: Real-time stats fetched from FakeStore API:
  - **Inventory Count**: Dynamic total items.
  - **Global Equity**: Automatic sum of all product values.
  - **Consumer Ratings**: Live average calculations.
- **Premium UI/UX**:
  - Clean, slate-themed layout using the **'Outfit'** typography.
  - Responsive Sidebar & Navbar for seamless navigation.
  - Interactive product grid with hover micro-animations.
- **Professional Architecture**: Reorganized folder structure (`/layout`, `/features`, `/auth`, `/ui`) for scalability.

---

## 📂 Folder Structure
```text
src/
├── components/          # Reusable UI & Feature logic
│   ├── auth/           # Login & Signup forms
│   ├── features/       # Todo, Counter, JokeGen, etc.
│   ├── layout/         # Header, Footer, Sidebar, Main
│   ├── portfolio/      # SPA Portfolio pages
│   ├── styling/        # CSS Methodologies demo
│   ├── theme/          # Theme switcher demo
│   └── ui/             # Global UI components (BB8Toggle, etc.)
├── context/            # Global Theme Context
├── dashboard/          # All Dashboard-specific logic & pages
│   ├── context/        # Auth Context provider
│   ├── layout/         # Dashboard-specific UI
│   └── pages/          # Stats & Profile views
├── App.jsx             # Root application orchestrator
└── main.jsx           # Entry point
```

---

## 🚀 Getting Started

1. **Clone the repo:**
   ```bash
   git clone [your-repo-link]
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run development server:**
   ```bash
   npm run dev
   ```

---

**Instructor:** Sir Talal Ahmed  
**Course:** Frontend Development – ReactJS  
**Student:** [Your Name]
