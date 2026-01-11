import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

// Since we copy and pasting the API link a lot, 
// create a variable to avoid errors
const BASE_URL = 'https://a7384245-6fc9-41d6-be08-135a93d41375-00-37eirzyfgqryi.sisko.replit.dev'

// ASYNC THUNK: for fetching a user's post 
export const fetchPostsByUser = createAsyncThunk('posts/fetchPostsByUser', 
    async (userId) => {
        const response = await fetch(`${BASE_URL}/posts/user/${userId}`);
        return response.json();
    });


// ASYNC THUNK: for saving a post 
export const savePost = createAsyncThunk( 
    'posts/savePost',
     async (postContent) => {
        const token = localStorage.getItem('authToken');
        const decode = jwtDecode(token);
        const userId = decode.id;

        const data = {
            title: 'Post Title',
            content: postContent,
            user_id: userId
        }

        const response = await axios.post(`${BASE_URL}/posts`, data);
        return response.data; // action.payload later...
     })

/*
    CREATING A SLICE: 
        1. name
        2. initial state - data
        3. reducers - actions that happened instantly (synchronous)
        4. extraReduce
*/
const postsSlice = createSlice({
    name: 'posts',
    initialState: { posts: [], loading: true },
    reducers: {  }, // immediately
    extraReducers: (builder) => {  // asynchronous/takes time - API requests
        
        // once the case becomes fulfilled... run this function
        builder.addCase(fetchPostsByUser.fulfilled, (state, action) => {
            state.loading = false;
            state.posts = action.payload // [{id:1, content:'Hello'}, {...}, ...];
        }),

        builder.addCase(savePost.fulfilled, (state, action) => {
            state.posts = [action.payload, ...state.posts]
        });
    }
})

export default postsSlice.reducer;


