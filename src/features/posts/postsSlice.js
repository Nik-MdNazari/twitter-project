import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";    
import axios from 'axios'
import { jwtDecode } from "jwt-decode";

const BASE_URL = "https://c8fbccf1-7c4a-4a1b-92e7-2125d448cd01-00-2qevzkh9n21hc.sisko.replit.dev"

// Async thunk for fetching a user's posts
export const fetchPostsByUser = createAsyncThunk(
    "posts/fetchByUser",
    async (user_id) => {
        const res = await fetch(`${BASE_URL}/posts/user/${user_id}`);
        return res.json();
    }
);

// Async Thunk for 
export const savePost = createAsyncThunk(
    "posts/savePost", 
    async (postContent) => {
        const token = localStorage.getItem("authToken")
        const decoded = jwtDecode(token)
        const userId = decoded.id

        const data = {
            title: 'Post title',
            content: postContent,
            userId: userId,
        }

        const res = await axios.post(`${BASE_URL}/posts`, data);
        return res.data;
    }
)

// Slice 
const postsSlice = createSlice({
    name: "posts",
    initialState: { posts: [], loading: true },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchPostsByUser.fulfilled, (state, action) => {
            state.posts = action.payload;
            state.loading = false;
        }),
        builder.addCase(savePost.fulfilled, (state, action) => {
            state.posts = [action.payload, ...state.posts]
        })
    },
});

export default postsSlice.reducer;
