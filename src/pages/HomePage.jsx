import { useSearchParams } from 'react-router-dom'
import JobResults from '../components/JobResults.jsx'
import SearchBar from '../components/SearchBar.jsx'

function HomePage() {
  const [searchParams] = useSearchParams()
  const searchText = searchParams.get('search')

  return (
    <>
      <h1 className="text-center text-2xl font-bold break-words sm:text-3xl">Cerca un lavoro da remoto</h1>
      <SearchBar />
      {searchText && (
        <JobResults paramName="search" paramValues={[searchText]} emptyMessage={`Nessun risultato per "${searchText}"`} />
      )}
    </>
  )
}

export default HomePage
