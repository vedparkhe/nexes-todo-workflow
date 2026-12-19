# NEXUS // Command Center

A production-quality, futuristic task manager built with React + TypeScript + Vite. NEXUS is designed to feel like a sci-fi command deck while staying fast and practical for everyday work.

## Features

- **Task management**: create, edit, delete, duplicate, and complete tasks
- **Rich task fields**: title, description, priority (low/medium/high/critical), due date, tags, subtasks/checklist, status
- **4 views** (animated switching):
  - **Board (Kanban)**: To Do / In Progress / Review / Done with drag-and-drop across and within columns
  - **List**: sorting (due date, priority, created, title) and grouping (status, priority, tag, none)
  - **Calendar**: month grid with due-date tasks and drag-to-reschedule
  - **Focus**: today's top mission + built-in Pomodoro timer (25/5) with SVG progress ring
- **Search & filters**: instant search (keyword + lightweight fuzzy matching), filter by priority, status, tag, and due-date range support in store
- **Command palette** (Ctrl/Cmd + K): create task, switch views, search/open tasks, toggle theme, load sample data
- **Keyboard-first workflow** with shortcuts modal (?)
- **Dashboard telemetry**: completed today/this week, streak, completion ring, priority breakdown, 7-day activity sparkline (SVG, no chart library)
- **Undo/redo** for task actions with toast notifications and an Undo action on delete
- **Import/export** all workspace data as JSON
- **Persistence**: localStorage via Zustand persist
- **Polished UX**: glassmorphism panels, neon accents, ambient animated background (pauses when tab is hidden), micro-interactions, completion burst + screen-edge pulse, responsive layout, reduced-motion support
- **Seed data**: realistic sample missions on first launch + "Sample data" / clear controls

## Tech stack

- React 18+ (React 19 runtime) + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- Zustand (persisted state)
- @dnd-kit (drag and drop)
- lucide-react (icons)
- date-fns (date utilities)

## Getting started

`ash
# from the nexus folder
npm install
npm run dev
`

Then open the local URL printed by Vite (usually http://localhost:5173).

## Build

`ash
npm run build
npm run preview
`

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| N | Create new task |
| / | Focus search |
| 1 | Board view |
| 2 | List view |
| 3 | Calendar view |
| 4 | Focus view |
| Ctrl/Cmd + K | Open command palette |
| Ctrl/Cmd + Z | Undo |
| Ctrl/Cmd + Y (or Ctrl/Cmd + Shift + Z) | Redo |
| Esc | Close modal/palette |
| ? | Show shortcuts |

## Project structure

`	ext
src/
  components/
    fx/          Ambient background effects
    layout/      Sidebar, top bar, command palette, shortcuts modal, dashboard
    tasks/       Task card and task modal
    ui/          Reusable UI primitives (Button, Modal, Badge, Toast, fields)
  hooks/         Keyboard shortcuts, pomodoro, media/reduced-motion helpers
  lib/           Utilities, seed data
  store/         Zustand store (state, actions, undo/redo, filters/stats)
  types/         Shared TypeScript types
  views/         Board, List, Calendar, Focus views
  App.tsx        App shell and view routing
  index.css      Theme tokens and global styles
`

## Notes

- Data is stored locally in your browser (localStorage key: 
exus-task-manager-v1).
- Use **Export** to back up your data as JSON and **Import** to restore it.
- Animations are reduced automatically when prefers-reduced-motion is enabled.
