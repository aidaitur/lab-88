import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosApi from "../../axiosApi";
import type {Post, PostMutation} from "../../types";

export const fetchPosts = createAsyncThunk<Post[]>(
    'posts/fetchAll',
    async () => {
        const response = await axiosApi.get<Post[]>('/posts');
        return response.data;
    }
);

export const fetchOnePost = createAsyncThunk<Post, string>(
    'posts/fetchOne',
    async (id) => {
        const response = await axiosApi.get<Post>(`/posts/${id}`);
        return response.data;
    }
);

export const createPost = createAsyncThunk<void, PostMutation>(
    'posts/create',
    async (postMutation) => {
        const formData = new FormData();
        formData.append('title', postMutation.title);

        if (postMutation.description) {
            formData.append('description', postMutation.description);
        }

        if (postMutation.image) {
            formData.append('image', postMutation.image);
        }

        await axiosApi.post('/posts', formData);
    }
);