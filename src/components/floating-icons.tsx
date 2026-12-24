import type { CSSProperties } from 'react'
import {
  siClaude,
  siDocker,
  siGit,
  siGo,
  siHubspot,
  siJavascript,
  siLaravel,
  siMysql,
  siN8n,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siTypescript,
  siVuedotjs,
} from 'simple-icons'

// OpenAI mark from @lobehub/icons-static-svg (MIT, LobeHub); simple-icons does not ship it.
const openai =
  'M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z'

// No AWS logo in either package, so a lambda glyph in AWS orange.
const lambda = 'M4 2h6.5L21 22h-4.6l-4-7.8L8.3 22H3.6l6.5-11.5L7.8 6H4z'

type Floating = { path: string; color: string; x: number; y: number; size: number }
const brand = (icon: { path: string; hex: string }, color = `#${icon.hex}`) => ({ path: icon.path, color })

// Beside the avatar, above all the text, so these are safe on every width.
const top: Floating[] = [
  { ...brand(siClaude), x: 8, y: 36, size: 34 },
  { path: openai, color: 'var(--foreground)', x: 85, y: 30, size: 32 },
  { ...brand(siPhp), x: 13, y: 118, size: 40 },
  { ...brand(siGo), x: 78, y: 120, size: 42 },
  { ...brand(siPython), x: 20, y: 30, size: 28 },
  { ...brand(siLaravel), x: 72, y: 34, size: 30 },
]

// In the side margins, which only exist on wide screens. y is a percentage here.
const sides: Floating[] = [
  { ...brand(siTypescript), x: 3, y: 34, size: 30 },
  { ...brand(siReact), x: 8, y: 46, size: 38 },
  { ...brand(siDocker), x: 4, y: 59, size: 36 },
  { ...brand(siPostgresql), x: 9, y: 71, size: 30 },
  { ...brand(siGit), x: 3, y: 83, size: 28 },
  { path: lambda, color: '#ff9900', x: 10, y: 87, size: 30 },
  { ...brand(siN8n), x: 8, y: 22, size: 32 },
  { ...brand(siJavascript), x: 93, y: 32, size: 28 },
  { ...brand(siVuedotjs), x: 88, y: 45, size: 34 },
  { ...brand(siNodedotjs), x: 92, y: 58, size: 36 },
  { ...brand(siMysql), x: 87, y: 72, size: 44 },
  { ...brand(siHubspot), x: 93, y: 84, size: 30 },
  { ...brand(siOpenjdk, '#ed8b00'), x: 88, y: 20, size: 34 }, // the package lists black, invisible in dark mode
]

export function FloatingIcons() {
  const icon = ({ path, color, x, y, size }: Floating, i: number, unit: 'px' | '%', className = '') => (
    <svg
      key={path}
      viewBox="0 0 24 24"
      fill={color}
      className={`floating absolute opacity-40 dark:opacity-35 ${className}`}
      style={
        {
          left: `${x}%`,
          top: `${y}${unit}`,
          width: size,
          height: size,
          // Uneven timings and directions keep the icons from moving in step.
          animationDuration: `${7 + (i % 5) * 1.7}s`,
          animationDelay: `${-i * 1.3}s`,
          '--dx': `${(i % 2 ? -1 : 1) * (10 + (i % 3) * 7)}px`,
          '--dy': `${(i % 4 < 2 ? -1 : 1) * (12 + (i % 4) * 5)}px`,
        } as CSSProperties
      }
    >
      <path d={path} />
    </svg>
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {top.map((f, i) => icon(f, i, 'px'))}
      {sides.map((f, i) => icon(f, i + top.length, '%', 'hidden lg:block'))}
    </div>
  )
}
