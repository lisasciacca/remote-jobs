import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs, getRequestKey } from '../redux/jobsSlice.js'
import JobList from './JobList.jsx'
import StatusMessage from './StatusMessage.jsx'

// chiede i lavori all'API e mostra lo stato o la lista
function JobResults({ paramName, paramValues, emptyMessage }) {
  const dispatch = useDispatch()
  const { list: jobs, status, errorMessage, requestKey } = useSelector((state) => state.jobs)
  const wantedRequestKey = getRequestKey({ paramName, paramValues })

  useEffect(() => {
    dispatch(fetchJobs(JSON.parse(wantedRequestKey)))
  }, [dispatch, wantedRequestKey])

  // finché la nostra richiesta non è partita, i dati in Redux sono di un'altra
  if (requestKey !== wantedRequestKey || status === 'loading') return <StatusMessage>Caricamento...</StatusMessage>
  if (status === 'failed') return <StatusMessage isError>{errorMessage}</StatusMessage>
  if (jobs.length === 0) return <StatusMessage>{emptyMessage}</StatusMessage>

  return <JobList jobs={jobs} />
}

export default JobResults
