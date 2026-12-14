import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import JobList from '../components/JobList.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { fetchJobs } from '../redux/jobsSlice.js'

function HomePage() {
  const [searchParams] = useSearchParams()
  const searchText = searchParams.get('search')
  const dispatch = useDispatch()
  const jobs = useSelector((state) => state.jobs.list)

  useEffect(() => {
    if (searchText) dispatch(fetchJobs(searchText))
  }, [dispatch, searchText])

  return (
    <>
      <h1 className="text-center text-3xl font-bold">Cerca un lavoro da remoto</h1>
      <SearchBar />
      {searchText && <JobList jobs={jobs} />}
    </>
  )
}

export default HomePage
