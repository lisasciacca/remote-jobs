import { Link } from 'react-router-dom'

function JobCard({ job }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded border border-line bg-surface px-4 py-3">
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
