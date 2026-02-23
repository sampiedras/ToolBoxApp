import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCarouselsData } from '@services/dataService';
import { logoutUser, loginUser } from '@store/slices/authSlice';

export const fetchCarousels = createAsyncThunk(
  'data/fetchCarousels',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const data = await getCarouselsData();
      return data;
    } catch (error) {
      if ([401, 403].includes(error.response?.status)) {
        dispatch(logoutUser());
      }
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const dataSlice = createSlice({
  name: 'data',
  initialState: {
    carousels: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    clearData: state => {
      state.carousels = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCarousels.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCarousels.fulfilled, (state, action) => {
        state.carousels = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchCarousels.rejected, (state, action) => {
        state.error = action.payload;
        state.status = 'failed';
      })
      .addCase(loginUser.fulfilled, state => {
        state.error = null;
      })
      .addCase(logoutUser.fulfilled, state => {
        state.error = null;
      });
  },
});

export const { clearData } = dataSlice.actions;
export default dataSlice.reducer;
