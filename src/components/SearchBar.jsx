import { useSearchParams } from 'react-router-dom'

function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchText = searchParams.get('search') ?? ''

  function handleSubmit(event) {
    event.preventDefault()
    const typedText = new FormData(event.currentTarget).get('search').trim()
    setSearchParams(typedText ? { search: typedText } : {})
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="my-6">
      <label htmlFor="search" className="sr-only">
        Cerca un lavoro
      </label>
      {/* key: il campo si riallinea quando cambia l'URL */}
      <input
        key={searchText}
        id="search"
        name="search"
        type="search"
        defaultValue={searchText}
        placeholder="developer"
        className="w-full rounded border border-line bg-surface px-4 py-3 placeholder:text-muted"
      />
    </form>
  )
}

export default SearchBar
