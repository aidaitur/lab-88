export interface User {
    _id: string;
    username: string;
    token: string;
}

export interface Post {
    _id: string;
    author: {
        _id: string;
        username: string;
    };
    title: string;
    description: string | null;
    image: string | null;
    createdAt: string;
}

export interface PostMutation {
    title: string;
    description: string;
    image: File | null;
}

export interface Comment {
    _id: string;
    author: {
        _id: string;
        username: string;
    };
    post: string;
    text: string;
}

export interface CommentMutation {
    post: string;
    text: string;
}