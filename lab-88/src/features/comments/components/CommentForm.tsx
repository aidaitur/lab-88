import React, { useState } from 'react';
import { TextField, Button, Box, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

interface Props {
    onSubmit: (text: string) => void;
    loading: boolean;
}

const CommentForm: React.FC<Props> = ({ onSubmit, loading }) => {
    const [text, setText] = useState('');

    const submitHandler = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onSubmit(text);
            setText('');
        }
    };

    return (
        <Box
            component="form"
            onSubmit={submitHandler}
            sx={{
                mt: 3,
                mb: 5,
                p: 2,
                border: '1px solid #e0e0e0',
                borderRadius: 2,
                bgcolor: '#ffffff'
            }}
        >
            <TextField
                label="Add a comment"
                placeholder="What are your thoughts?"
                fullWidth
                multiline
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
                disabled={loading}
                variant="outlined"
                sx={{ mb: 2 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading || !text.trim()}
                    endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                    sx={{ px: 4 }}
                >
                    {loading ? 'Posting...' : 'Post Comment'}
                </Button>
            </Box>
        </Box>
    );
};

export default CommentForm;