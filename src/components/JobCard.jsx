import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toggleFavorite } from '../redux/favoritesSlice.js'

function JobCard({ job }) {
  const dispatch = useDispatch()
  const isFavorite = useSelector((state) => state.favorites.companies.includes(job.company_name))

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded border border-line bg-surface px-4 py-3">
      <button
        type="button"
        onClick={() => dispatch(toggleFavorite(job.company_name))}
        aria-pressed={isFavorite}
        aria-label={`${job.company_name} tra i preferiti`}
        className={`cursor-pointer text-2xl leading-none ${isFavorite ? 'text-accent' : 'text-muted hover:text-accent'}`}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      <Link to={`/company?name=${encodeURIComponent(job.company_name)}`} className="font-bold hover:text-accent">
        {job.company_name}
      </Link>
      <a href={job.url} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
        {job.title}
        <span className="sr-only"> (si apre in una nuova scheda)</span>
      </a>
    </li>
  )
}

export default JobCard
