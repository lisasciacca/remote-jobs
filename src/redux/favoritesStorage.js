const STORAGE_KEY = 'remote-jobs:favorite-companies'

export function loadFavoriteCompanies() {
  try {
    const savedCompanies = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(savedCompanies) ? savedCompanies : []
  } catch {
    return []
  }
}

export function saveFavoriteCompanies(companies) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(companies))
  } catch {
    // salvataggio non disponibile: i preferiti restano solo in memoria
  }
}
