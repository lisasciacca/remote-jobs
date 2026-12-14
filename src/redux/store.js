import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './favoritesSlice.js'
import { saveFavoriteCompanies } from './favoritesStorage.js'
import jobsReducer from './jobsSlice.js'

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    jobs: jobsReducer,
  },
})

// a ogni modifica dello store salviamo i preferiti
store.subscribe(() => saveFavoriteCompanies(store.getState().favorites.companies))
