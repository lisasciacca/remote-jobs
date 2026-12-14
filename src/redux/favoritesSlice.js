import { createSlice } from '@reduxjs/toolkit'
import { loadFavoriteCompanies } from './favoritesStorage.js'

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { companies: loadFavoriteCompanies() },
  reducers: {
    toggleFavorite: (state, action) => {
      const companyName = action.payload

      if (state.companies.includes(companyName)) {
        state.companies = state.companies.filter((savedName) => savedName !== companyName)
      } else {
        state.companies.push(companyName)
      }
    },
  },
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer
