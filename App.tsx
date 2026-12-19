
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AmbientBackground } from '@/components/fx/AmbientBackground'
import { Sidebar, MobileNav } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { CommandPalette } from '@/components/layout/CommandPalette'
import { ShortcutsModal } from '@/components/layout/ShortcutsModal'
import { DashboardPanel } from '@/components/layout/DashboardPanel'
import { TaskModal } from '@/components/tasks/TaskModal'
import { ToastViewport } from '@/components/ui/Toast'
import { KanbanView } from '@/views/KanbanView'
import { ListView } from '@/views/ListView'
import { CalendarView } from '@/views/CalendarView'
import { YearView } from '@/views/YearView'
import { FocusView } from '@/views/FocusView'
import { useStore } from '@/store/useStore'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'

export default function App() {
  const view = useStore((s) => s.view)
  const theme = useStore((s) => s.theme)

  const [mobileOpen, setMobileOpen] = useState(false)
  const [pulse, setPulse] = useState(0)

  useKeyboardShortcuts()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Edge pulse on task completion
  useEffect(() => {
    let prevDone = useStore.getState().tasks.filter(
      (t) => t.status === 'done'
    ).length

    const unsub = useStore.subscribe((state) => {
      const done = state.tasks.filter(
        (t) => t.status === 'done'
      ).length

      if (done > prevDone) {
        setPulse((p) => p + 1)
      }

      prevDone = done
    })

    return unsub
  }, [])

  return (
    <div className="min-h-screen text-[var(--app-text)] relative">
      <AmbientBackground />

      {/* Edge pulse overlay */}
      <div
        key={pulse}
        className={
          pulse > 0
            ? 'pointer-events-none fixed inset-0 z-[60] edge-pulse'
            : 'hidden'
        }
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-screen">
        <Sidebar
          mobileOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar onMenu={() => setMobileOpen(true)} />

          <main className="flex-1 px-4 md:px-6 py-5 pb-24 md:pb-6 space-y-5">
            <DashboardPanel />

            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{
                  opacity: 0,
                  y: 12,
                  filter: 'blur(6px)',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                  filter: 'blur(4px)',
                }}
                transition={{
                  duration: 0.22,
                  ease: 'easeOut',
                }}
              >
                {view === 'board' && <KanbanView />}
                {view === 'list' && <ListView />}
                {view === 'calendar' && <CalendarView />}
                {view === 'year' && <YearView />}
                {view === 'focus' && <FocusView />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      <MobileNav />
      <TaskModal />
      <CommandPalette />
      <ShortcutsModal />
      <ToastViewport />
    </div>
  )
}
