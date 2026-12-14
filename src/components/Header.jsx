import { Link, NavLink } from 'react-router-dom'

function getNavLinkClass({ isActive }) {
  return isActive ? 'text-accent underline underline-offset-4' : 'hover:text-accent'
}

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-6 py-4">
      <Link to="/" className="text-lg font-bold text-accent">
        Remote Jobs
      </Link>

      <nav className="flex gap-6">
        <NavLink to="/" className={getNavLinkClass}>
          Cerca
        </NavLink>
        <NavLink to="/favorites" className={getNavLinkClass}>
          Preferiti
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
