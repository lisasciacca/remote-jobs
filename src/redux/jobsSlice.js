import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs'

// paramName è 'search' oppure 'company'
async function requestJobs(paramName, paramValue) {
  const response = await fetch(`${API_URL}?${paramName}=${encodeURIComponent(paramValue)}`)
  if (!response.ok) throw new Error('Errore nella richiesta')

  const result = await response.json()
  if (paramName !== 'company') return result.data

  // l'API trova anche i nomi simili: teniamo solo l'azienda esatta
  return result.data.filter((job) => job.company_name === paramValue)
}

export const getRequestKey = (request) => JSON.stringify(request)

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async ({ paramName, paramValues }) => {
  const jobGroups = await Promise.all(paramValues.map((paramValue) => requestJobs(paramName, paramValue)))
  return jobGroups.flat()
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
        state.requestKey = getRequestKey(action.meta.arg)
        state.currentRequestId = action.meta.requestId
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        // ignora le risposte di richieste precedenti arrivate in ritardo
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
