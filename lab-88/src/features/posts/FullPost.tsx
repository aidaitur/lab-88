import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Box, CircularProgress, Divider, TextField, Button, Paper, CardMedia } from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchOnePost } from './postsThunks';
import { selectSinglePost, selectSinglePostLoading } from './postsSelectors';
import { fetchComments, createComment } from '../comments/commentsThunks';
import { selectComments, selectCommentsFetching } from '../comments/commentsSelectors';
import { selectUser } from '../users/usersSelectors';
import dayjs from 'dayjs';
import { apiURL } from '../../constants';

const FullPost = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const user = useAppSelector(selectUser);

    const post = useAppSelector(selectSinglePost);
    const postLoading = useAppSelector(selectSinglePostLoading);

    const comments = useAppSelector(selectComments);
    const commentsLoading = useAppSelector(selectCommentsFetching);

    const [commentText, setCommentText] = useState('');

    useEffect(() => {
        if (id) {
            dispatch(fetchOnePost(id));
            dispatch(fetchComments(id));
        }
    }, [dispatch, id]);

    const onCommentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim() || !id) return;

        await dispatch(createComment({ post: id, text: commentText })).unwrap();
        setCommentText('');
        dispatch(fetchComments(id));
    };

    if (postLoading || !post) return <CircularProgress sx={{ display: 'block', m: '50px auto' }} />;

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>

            <Typography variant="h3">{post.title}</Typography>
            <Typography variant="caption" color="text.secondary">
                {dayjs(post.createdAt).format('DD.MM.YYYY HH:mm')} by <b>{post.author.username}</b>
            </Typography>

            {post.image && (
                <CardMedia
                    component="img"
                    image={`${apiURL}/${post.image}`}
                    sx={{ width: '100%', maxHeight: '400px', objectFit: 'contain', my: 3, bgcolor: '#f0f0f0' }}
                />
            )}

            <Typography variant="body1" sx={{ mt: 3, whiteSpace: 'pre-wrap' }}>
                {post.description}
            </Typography>

            <Divider sx={{ my: 5 }} />

            <Typography variant="h5" sx={{ mb: 2 }}>Comments</Typography>

            {commentsLoading ? <CircularProgress size={24} /> : (
                comments.map(comment => (
                    <Paper key={comment._id} sx={{ p: 2, mb: 2, bgcolor: '#f9f9f9' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                            {comment.author.username}
                        </Typography>
                        <Typography variant="body2">{comment.text}</Typography>
                    </Paper>
                ))
            )}

            {user ? (
                <Box component="form" onSubmit={onCommentSubmit} sx={{ mt: 4 }}>
                    <TextField
                        label="Add a comment"
                        fullWidth
                        multiline
                        rows={2}
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        required
                    />
                    <Button type="submit" variant="contained" sx={{ mt: 2 }}>
                        Send
                    </Button>
                </Box>
            ) : (
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                    Please log in to leave a comment.
                </Typography>
            )}
        </Container>
    );
};

export default FullPost;