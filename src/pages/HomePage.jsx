import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import JobList from '../components/JobList.jsx'
import SearchBar from '../components/SearchBar.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import { fetchJobs } from '../redux/jobsSlice.js'

function HomePage() {
  const [searchParams] = useSearchParams()
  const searchText = searchParams.get('search')
  const dispatch = useDispatch()
  const { list: jobs, status, errorMessage, requestKey } = useSelector((state) => state.jobs)
  // finché la richiesta di questa ricerca non è partita, i dati in Redux sono di un'altra
  const isLoading = requestKey !== searchText || status === 'loading'

  useEffect(() => {
    if (searchText) dispatch(fetchJobs(searchText))
  }, [dispatch, searchText])

  function renderResults() {
    if (isLoading) return <StatusMessage>Caricamento...</StatusMessage>
    if (status === 'failed') return <StatusMessage isError>{errorMessage}</StatusMessage>
    if (jobs.length === 0) return <StatusMessage>Nessun risultato per "{searchText}"</StatusMessage>
    return <JobList jobs={jobs} />
  }

  return (
    <>
      <h1 className="text-center text-3xl font-bold">Cerca un lavoro da remoto</h1>
      <SearchBar />
      {searchText && renderResults()}
    </>
  )
}

export default HomePage
