import type {RootState} from "../../app/store.ts";

export const selectPosts = (state: RootState) => state.posts.items;
export const selectPostsFetching = (state: RootState) => state.posts.fetchLoading;
export const selectSinglePost = (state: RootState) => state.posts.item;
export const selectSinglePostLoading = (state: RootState) => state.posts.singleLoading;
export const selectPostCreating = (state: RootState) => state.posts.createLoading;