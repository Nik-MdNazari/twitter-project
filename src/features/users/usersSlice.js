import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const BASE_URL = "https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev"

// Async thunk for search users profile 
export const searchUser = createAsyncThunk(
    "users/search",
    async (term) => {
        const res = await fetch(`${BASE_URL}/search?q=${term}`)
        return res.json();
    }
);


// Async thunk for fetch users profile
export const fetchProfile = createAsyncThunk(
    "users/fetchProfile",
    async (user_id) => {
        const res = await fetch(`${BASE_URL}/users/${user_id}`)
        return res.json()
    }
)

// Users slice
const usersSlice = createSlice({
    name: 'users',
    initialState: { results: [], profile: null, loading: true, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(searchUser.pending, (state) => {
            state.loading = true
            state.error = null
        })
        .addCase(searchUser.fulfilled, (state, action) => {
            state.results = action.payload
            state.loading = false;
        })
        .addCase(searchUser.rejected, (state, action) => {
            state.error = action.error.message
            state.loading = false;
        }),

        builder.addCase(fetchProfile.pending, (state) => {
            state.loading = true
            state.error = false
        })
        .addCase(fetchProfile.fulfilled, (state, action) => {
            state.profile = action.payload
            state.loading = false;
        })
        .addCase(fetchProfile.rejected, (state, action) => {
            state.error = action.error.message
            state.loading = false
        })
    }
})

export default usersSlice.reducer