import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosApi from "../../axiosApi";
import type {Comment, CommentMutation} from "../../types";

export const fetchComments = createAsyncThunk<Comment[], string>(
    'comments/fetchAllByPost',
    async (postId) => {
        const response = await axiosApi.get<Comment[]>(`/comments?post=${postId}`);
        return response.data;
    }
);

export const createComment = createAsyncThunk<void, CommentMutation>(
    'comments/create',
    async (commentMutation) => {
        await axiosApi.post('/comments', commentMutation);
    }
);