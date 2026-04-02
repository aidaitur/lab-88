import React, { useState } from 'react';
import { Box, Button, TextField, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import FileInput from '../../../components/UI/FileInput/FileInput';
import type {PostMutation} from '../../../types';

interface Props {
    onSubmit: (post: PostMutation) => void;
    loading: boolean;
}

const PostForm: React.FC<Props> = ({ onSubmit, loading }) => {
    const [state, setState] = useState<PostMutation>({
        title: '',
        description: '',
        image: null,
    });

    const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setState(prev => ({ ...prev, [name]: value }));
    };

    const fileChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, files } = e.target;
        if (files) {
            setState(prev => ({ ...prev, [name]: files[0] }));
        }
    };

    const submitHandler = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(state);
    };

    const isFormInvalid = !state.title.trim() || (!state.description.trim() && !state.image);

    return (
        <Box component="form" onSubmit={submitHandler} sx={{ mt: 2 }}>
            <TextField
                label="Post Title"
                name="title"
                required
                fullWidth
                value={state.title}
                onChange={inputChangeHandler}
                sx={{ mb: 2 }}
                disabled={loading}
            />

            <TextField
                label="Description (optional if image provided)"
                name="description"
                fullWidth
                multiline
                rows={4}
                value={state.description}
                onChange={inputChangeHandler}
                sx={{ mb: 2 }}
                disabled={loading}
            />

            <FileInput
                label="Image (optional if description provided)"
                name="image"
                onChange={fileChangeHandler}
                errors={{}}
            />

            <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading || isFormInvalid}
                sx={{ mt: 3 }}
                endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
            >
                {loading ? 'Creating...' : 'Create Post'}
            </Button>
        </Box>
    );
};

export default PostForm;