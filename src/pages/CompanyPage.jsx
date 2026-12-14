import { useSearchParams } from 'react-router-dom'
import JobResults from '../components/JobResults.jsx'
import StatusMessage from '../components/StatusMessage.jsx'

function CompanyPage() {
  const [searchParams] = useSearchParams()
  const companyName = searchParams.get('name')

  if (!companyName) return <StatusMessage>Nessuna azienda selezionata</StatusMessage>

  return (
    <>
      <h1 className="mb-6 text-center text-2xl font-bold break-words sm:text-3xl">Offerte di {companyName}</h1>
      <JobResults paramName="company" paramValues={[companyName]} emptyMessage="Nessuna offerta per questa azienda" />
    </>
  )
}

export default CompanyPage
