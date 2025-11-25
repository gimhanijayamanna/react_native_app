import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { loginUser } from '../../api/client';
import { AuthState, User } from '../../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_STORAGE_KEY = '@sportify:user';

export const login = createAsyncThunk(
    'auth/login',
    async ({ username, password }: { username: string; password: string }) => {
        const data = await loginUser(username, password);
        await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data));
        return data;
    }
);

export const logout = createAsyncThunk('auth/logout', async () => {
    await AsyncStorage.removeItem(USER_STORAGE_KEY);
});

export const loadUser = createAsyncThunk('auth/loadUser', async () => {
    const userJson = await AsyncStorage.getItem(USER_STORAGE_KEY);
    if (userJson) {
        return JSON.parse(userJson);
    }
    return null;
});

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Login
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action: PayloadAction<User>) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Login failed';
            })
            // Logout
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
            })
            // Load user
            .addCase(loadUser.fulfilled, (state, action) => {
                if (action.payload) {
                    state.user = action.payload;
                    state.isAuthenticated = true;
                }
            });
    },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
