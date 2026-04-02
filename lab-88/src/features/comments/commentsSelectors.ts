import type {RootState} from "../../app/store.ts";

export const selectComments = (state: RootState) => state.comments.items;
export const selectCommentsFetching = (state: RootState) => state.comments.fetchLoading;
