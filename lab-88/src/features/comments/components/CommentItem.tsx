import React from 'react';
import { Paper, Typography, Box, Avatar } from '@mui/material';
import type {Comment} from '../../../types';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

interface Props {
    comment: Comment;
}

const CommentItem: React.FC<Props> = ({ comment }) => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2,
                mb: 2,
                bgcolor: '#f8f9fa',
                borderRadius: 2,
                border: '1px solid #e0e0e0'
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: 'primary.light' }}>
                    <AccountCircleIcon />
                </Avatar>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    {comment.author.username}
                </Typography>
            </Box>
            <Box sx={{ pl: 5 }}>
                <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.5 }}>
                    {comment.text}
                </Typography>
            </Box>
        </Paper>
    );
};

export default CommentItem;