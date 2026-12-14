import { useSelector } from 'react-redux'
import JobResults from '../components/JobResults.jsx'
import StatusMessage from '../components/StatusMessage.jsx'

function FavoritesPage() {
  const favoriteCompanies = useSelector((state) => state.favorites.companies)

  return (
    <>
      <h1 className="mb-6 text-center text-3xl font-bold">Preferiti</h1>
      {favoriteCompanies.length === 0 ? (
        <StatusMessage>Non hai ancora aziende preferite</StatusMessage>
      ) : (
        <JobResults paramName="company" paramValues={favoriteCompanies} emptyMessage="Nessuna offerta dalle aziende preferite" />
      )}
    </>
  )
}

export default FavoritesPage
