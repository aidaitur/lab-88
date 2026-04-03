import express from 'express';
import Comment from '../models/Comment';
import auth, { RequestWithUser } from '../middleware/auth';

const commentsRouter = express.Router();

commentsRouter.get('/', async (req, res) => {
    try {
        const filter = req.query.post ? { post: req.query.post } : {};
        const comments = await Comment.find(filter).populate('user', 'username');
        res.send(comments);
    } catch {
        res.sendStatus(500);
    }
});

commentsRouter.post('/', auth, async (req, res) => {
    const user = (req as RequestWithUser).user;

    const comment = new Comment({
        user: user._id,
        post: req.body.post,
        text: req.body.text,
    });

    await comment.save();
    res.send(comment);
});

export default commentsRouter;