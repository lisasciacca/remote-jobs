import { useSearchParams } from 'react-router-dom'

function CompanyPage() {
  const [searchParams] = useSearchParams()
  const companyName = searchParams.get('name')

  return <h1 className="text-center text-3xl font-bold">Offerte di {companyName}</h1>
}

export default CompanyPage
