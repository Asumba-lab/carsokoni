import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import carData from '../../data/cars'

export const fetchCars = createAsyncThunk('cars/fetchCars', async () => {
  // simulate loading from local data
  return carData
})

const initialState = {
  items: [],
  loading: false,
  error: null,
  filters: {
  priceRange: [0, 10000000],
  brands: [],
  categories: [],
  searchTerm: '',
  yearRange: [2000, 2030]
  },
  sortBy: 'newest'
}

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    filterCars(state, action) {
      state.filters = { ...state.filters, ...action.payload }
    },
    sortCars(state, action) {
      state.sortBy = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => { state.loading = true })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchCars.rejected, (state, action) => { state.loading = false; state.error = action.error.message })
  }
})

export const { filterCars, sortCars } = carsSlice.actions
export default carsSlice.reducer
