import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs'

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async (searchText) => {
  const response = await fetch(`${API_URL}?search=${encodeURIComponent(searchText)}`)
  if (!response.ok) throw new Error('Errore nella richiesta')

  const result = await response.json()
  return result.data
})

const jobsSlice = createSlice({
  name: 'jobs',
  initialState: { list: [], status: 'idle', errorMessage: '', requestKey: null, currentRequestId: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state, action) => {
        state.list = []
        state.status = 'loading'
        state.errorMessage = ''
        state.requestKey = action.meta.arg
        state.currentRequestId = action.meta.requestId
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        // ignora le risposte di ricerche precedenti arrivate in ritardo
        if (action.meta.requestId !== state.currentRequestId) return
        state.status = 'succeeded'
        state.list = action.payload
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return
        state.status = 'failed'
        state.errorMessage = action.error.message
      })
  },
})

export default jobsSlice.reducer
