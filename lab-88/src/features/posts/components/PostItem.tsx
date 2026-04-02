import React from 'react';
import { Card, CardContent, CardMedia, Typography, Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import dayjs from 'dayjs';
import type {Post} from '../../../types';
import { apiURL } from '../../../constants';

interface Props {
    post: Post;
}

const PostItem: React.FC<Props> = ({ post }) => {
    return (
        <Card
            sx={{
                display: 'flex',
                mb: 2,
                transition: '0.3s',
                '&:hover': { boxShadow: 6 },
                textDecoration: 'none'
            }}
            component={NavLink}
            to={`/posts/${post._id}`}
        >
            <Box sx={{
                width: 150,
                minWidth: 150,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#f5f5f5',
                borderRight: '1px solid #eee'
            }}>
                {post.image ? (
                    <CardMedia
                        component="img"
                        image={`${apiURL}/${post.image}`}
                        alt={post.title}
                        sx={{ height: '100%', objectFit: 'cover' }}
                    />
                ) : (
                    <ChatBubbleOutlineIcon sx={{ fontSize: 40, color: '#bdbdbd' }} />
                )}
            </Box>

            <CardContent sx={{ flex: 1 }}>
                <Typography variant="caption" color="text.secondary">
                    {dayjs(post.createdAt).format('DD.MM.YYYY HH:mm')} | by <b>{post.author.username}</b>
                </Typography>
                <Typography variant="h6" component="div" sx={{ mt: 1, color: 'primary.main' }}>
                    {post.title}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default PostItem;