import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import config from './config';
import usersRouter from './routes/user';
import postsRouter from './routes/posts';
import commentsRouter from './routes/comments';

const app = express();
const port = 8000;

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true, // Разрешаем передачу кук/заголовков авторизации
}));

app.use(express.json());
app.use(express.static('public'));

app.use('/users', usersRouter);
app.use('/posts', postsRouter);
app.use('/comments', commentsRouter);

const run = async () => {
    try {

        await mongoose.connect(config.db);

        app.listen(port, () => {
            console.log(`Server started on ${port} port!`);
        });
    } catch (e) {
        console.error('Ошибка при запуске сервера:', e);
    }

    process.on('SIGINT', async () => {
        await mongoose.disconnect();
        console.log('Mongoose disconnected');
        process.exit();
    });
};

run();