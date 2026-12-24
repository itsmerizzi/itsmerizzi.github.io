import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

// The "dark" class on <html> is the only state; public/theme.js sets it on load.
function toggle() {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    // Storage blocked: the choice lasts until reload.
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <Button type="button" variant="outline" size="icon" onClick={toggle} className={`overflow-hidden rounded-full ${className ?? ''}`}>
      <Sun aria-hidden="true" className="absolute scale-0 -rotate-90 transition-[rotate,scale] duration-500 motion-reduce:transition-none dark:scale-100 dark:rotate-0" />
      <Moon aria-hidden="true" className="absolute transition-[rotate,scale] duration-500 motion-reduce:transition-none dark:scale-0 dark:rotate-90" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:block">Switch to light theme</span>
    </Button>
  )
}
