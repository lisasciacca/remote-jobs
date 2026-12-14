import JobCard from './JobCard.jsx'

function JobList({ jobs }) {
  return (
    <ul className="flex flex-col gap-2">
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} />
      ))}
    </ul>
  )
}

export default JobList
