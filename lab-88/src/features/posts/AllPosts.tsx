import { useEffect } from 'react';
import { Box, CircularProgress, Container, Typography, Stack } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchPosts } from './postsThunks';
import { selectPosts, selectPostsFetching } from './postsSelectors';
import PostItem from './components/PostItem';

const AllPosts = () => {
    const dispatch = useAppDispatch();
    const posts = useAppSelector(selectPosts);
    const loading = useAppSelector(selectPostsFetching);

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Forum Posts
            </Typography>

            <Stack spacing={3}>
                {posts.map((post) => (
                <PostItem key={post._id} post={post} />
                ))}
            </Stack>

            {posts.length === 0 && !loading && (
                <Typography variant="h6" textAlign="center" color="text.secondary" sx={{ mt: 4 }}>
                    No posts yet. Be the first to create one!
                </Typography>
            )}
        </Container>
    );
};

export default AllPosts;