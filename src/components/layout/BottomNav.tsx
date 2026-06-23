import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Feed', end: true },
  { to: '/search', label: 'Search', end: false },
  { to: '/upload', label: 'Upload', end: false },
  { to: '/profile', label: 'Profile', end: false },
] as const

export function BottomNav() {
  return (
    <nav className="border-t border-zinc-800 bg-zinc-950/95 backdrop-blur">
      <ul className="grid grid-cols-4">
        {navItems.map(({ to, label, end }) => (
          <li key={to}>
            <NavLink
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-2 py-3 text-xs transition ${
                  isActive ? 'text-violet-400' : 'text-zinc-400 hover:text-zinc-200'
                }`
              }
              end={end}
              to={to}
            >
              <span className="text-base">{label.charAt(0)}</span>
              <span>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
