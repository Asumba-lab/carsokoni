import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const loginUser = createAsyncThunk('user/login', async (credentials) => {
  // mock auth
  return { id: 'user_1', name: 'Test User', email: credentials.email }
})

const initialState = {
  isAuthenticated: false,
  userInfo: null,
  loading: false
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logoutUser(state) {
      state.isAuthenticated = false
      state.userInfo = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true })
      .addCase(loginUser.fulfilled, (state, action) => { state.loading = false; state.isAuthenticated = true; state.userInfo = action.payload })
      .addCase(loginUser.rejected, (state) => { state.loading = false })
  }
})

export const { logoutUser } = userSlice.actions
export default userSlice.reducer
