# Daily Workout Tracker

A full-stack workout tracking web application built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Database & Auth:** [Supabase](https://supabase.com/) (`@supabase/supabase-js`, `@supabase/ssr`)
- **Package Manager:** npm

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── (routes)
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── login/
│   │   ├── register/
│   │   ├── dashboard/
│   │   ├── workouts/
│   │   │   └── new/
│   │   └── history/
│   ├── components/
│   ├── lib/
│   └── types/
├── public/
├── .env.example
├── README.md
└── package.json
```

## Getting Started

### 1. Prerequisites

- Node.js (v18.17 or higher recommended)
- npm

### 2. Installation

Clone the repository (or navigate to the project directory) and install dependencies:

```bash
npm install
```

### 3. Environment Setup

Copy `.env.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.example .env.local
```

Fill in the required values:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

### 4. Running the Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run start` - Runs the built production application
- `npm run lint` - Runs ESLint checks
