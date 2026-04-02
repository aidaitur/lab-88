import { createSlice } from "@reduxjs/toolkit";
import type {Post} from "../../types";
import { fetchOnePost, fetchPosts } from "./postsThunks";

interface PostsState {
    items: Post[];
    item: Post | null;
    fetchLoading: boolean;
    singleLoading: boolean;
    createLoading: boolean;
}

const initialState: PostsState = {
    items: [],
    item: null,
    fetchLoading: false,
    singleLoading: false,
    createLoading: false,
};

export const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchPosts.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchPosts.fulfilled, (state, {payload}) => {
            state.fetchLoading = false;
            state.items = payload;
        });
        builder.addCase(fetchPosts.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(fetchOnePost.pending, (state) => {
            state.singleLoading = true;
        });
        builder.addCase(fetchOnePost.fulfilled, (state, {payload}) => {
            state.singleLoading = false;
            state.item = payload;
        });
        builder.addCase(fetchOnePost.rejected, (state) => {
            state.singleLoading = false;
        });
    }
});

export const postsReducer = postsSlice.reducer;