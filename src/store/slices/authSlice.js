import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from '@services/authService';

const TOKEN_KEY = '@AUTH_TOKEN';
const TYPE_KEY = '@AUTH_TYPE';

export const loginUser = createAsyncThunk(
  'auth/login',
  async (sub, { rejectWithValue }) => {
    try {
      const data = await login(sub);
      await AsyncStorage.multiSet([
        [TOKEN_KEY, data.token],
        [TYPE_KEY, data.type || 'Bearer'],
      ]);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const checkAuth = createAsyncThunk(
  'auth/check',
  async (_, { rejectWithValue }) => {
    try {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      const type = await AsyncStorage.getItem(TYPE_KEY);
      if (token) {
        return { token, type };
      }
      return rejectWithValue('No session');
    } catch (e) {
      return rejectWithValue(e.message);
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await AsyncStorage.multiRemove([TOKEN_KEY, TYPE_KEY]);
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: null,
    type: null,
    status: 'idle',
    error: null,
    isAuthenticated: false,
    isSplash: true,
  },
  reducers: {
    setSplashComplete: (state) => {
      state.isSplash = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.type = action.payload.type;
        state.isAuthenticated = true;
        state.isSplash = false;
        state.status = 'succeeded';
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload;
        state.isAuthenticated = false;
        state.isSplash = false;
        state.status = 'failed';
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.type = action.payload.type;
        state.isAuthenticated = true;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.token = null;
        state.type = null;
        state.isAuthenticated = false;
        state.status = 'idle';
        state.error = null;
      });
  },
});

export const { clearError, setSplashComplete } = authSlice.actions;
export default authSlice.reducer;
