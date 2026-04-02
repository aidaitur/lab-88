import { createSlice } from "@reduxjs/toolkit";
import type {Comment} from "../../types";
import { fetchComments, createComment } from "./commentsThunks";

interface CommentsState {
    items: Comment[];
    fetchLoading: boolean;
    createLoading: boolean;
}

const initialState: CommentsState = {
    items: [],
    fetchLoading: false,
    createLoading: false,
};

export const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchComments.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchComments.fulfilled, (state, {payload}) => {
            state.fetchLoading = false;
            state.items = payload;
        });
        builder.addCase(fetchComments.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(createComment.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createComment.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createComment.rejected, (state) => {
            state.createLoading = false;
        });
    }
});

export const commentsReducer = commentsSlice.reducer;