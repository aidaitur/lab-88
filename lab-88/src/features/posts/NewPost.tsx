import { Container, Typography, Paper } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createPost } from './postsThunks';
import { selectPostCreating } from './postsSelectors';
import { useNavigate } from 'react-router-dom';
import type { PostMutation } from '../../types';
import { toast } from 'react-toastify';
import PostForm from './components/PostForm';

const NewPost = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const loading = useAppSelector(selectPostCreating);

    const onFormSubmit = async (postData: PostMutation) => {
        try {

            if (!postData.title.trim()) {
                return toast.error('Title is required!');
            }
            if (!postData.description.trim() && !postData.image) {
                return toast.error('Please provide either a description or an image!');
            }

            await dispatch(createPost(postData)).unwrap();
            toast.success('Post created successfully!');
            navigate('/');
        } catch {
            toast.error('Could not create post');
        }
    };

    return (
        <Container maxWidth="sm">
            <Paper sx={{ p: 4, mt: 4 }}>
                <Typography variant="h4" sx={{ mb: 3 }}>Add new post</Typography>

                <PostForm onSubmit={onFormSubmit} loading={loading} />

            </Paper>
        </Container>
    );
};

export default NewPost;