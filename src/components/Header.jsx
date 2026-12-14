import { useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router-dom'

function getNavLinkClass({ isActive }) {
  return isActive ? 'text-accent underline underline-offset-4' : 'hover:text-accent'
}

function Header() {
  const favoritesCount = useSelector((state) => state.favorites.companies.length)

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
      <Link to="/" className="text-lg font-bold text-accent">
        Remote Jobs
      </Link>

      <nav className="flex gap-6">
        <NavLink to="/" className={getNavLinkClass}>
          Cerca
        </NavLink>
        <NavLink to="/favorites" className={getNavLinkClass}>
          Preferiti
          <span className="ml-2 inline-block min-w-5 rounded-full bg-accent px-1 text-center text-xs text-page">
            {favoritesCount}
            <span className="sr-only"> aziende</span>
          </span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
