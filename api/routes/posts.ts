import express from 'express';
import Post from '../models/Post';
import auth, { RequestWithUser } from '../middleware/auth';
import { imagesUpload } from '../middleware/multer';

const postsRouter = express.Router();

postsRouter.get('/', async (_req, res) => {
    try {

        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .populate('user', 'username');
        res.send(posts);
    } catch (e) {
        res.sendStatus(500);
    }
});

postsRouter.get('/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('user', 'username');
        if (!post) return res.status(404).send({error: 'Not found'});
        res.send(post);
    } catch {
        res.sendStatus(500);
    }
});

postsRouter.post('/', auth, imagesUpload.single('image'), async (req, res) => {
    const user = (req as RequestWithUser).user;

    if (!req.body.title) return res.status(400).send({error: 'Title is required'});
    if (!req.body.description && !req.file) {
        return res.status(400).send({error: 'Description or image must be present'});
    }

    const post = new Post({
        user: user._id,
        title: req.body.title,
        description: req.body.description || null,
        image: req.file ? 'images/' + req.file.filename : null,
    });

    await post.save();
    res.send(post);
});

export default postsRouter;