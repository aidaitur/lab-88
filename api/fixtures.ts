import mongoose from 'mongoose';
import config from './config';
import User from './models/User';
import Post from './models/Post';
import Comment from './models/Comment';

const run = async () => {
    await mongoose.connect(config.db);
    const db = mongoose.connection;

    try {
        await db.dropCollection('comments');
        await db.dropCollection('posts');
        await db.dropCollection('users');
    } catch (e) {
        console.log('Collections were not present, skipping drop');
    }

    const [user1, user2] = await User.create(
        {
            username: 'JohnDoe',
            password: '123',
            confirmPassword: '123'
        },
        {
            username: 'JaneSmith',
            password: '123',
            confirmPassword: '123'
        }
    );

    const [post1, post2] = await Post.create(
        {
            user: user1!._id,
            title: 'First Reddit Post',
            description: 'This is a text post'
        },
        {
            user: user2!._id,
            title: 'Look at my photo!',
            image: 'fixtures/sample.jpg'
        }
    );

    await Comment.create(
        {
            user: user2!._id,
            post: post1!._id,
            text: 'Great post, John!'
        },
        {
            user: user1!._id,
            post: post1!._id,
            text: 'Thanks, Jane!'
        },
        {
            user: user1!._id,
            post: post2!._id,
            text: 'Nice picture!'
        },
        {
            user: user2!._id,
            post: post2!._id,
            text: 'Glad you liked it!'
        }
    );

    console.log('Fixtures created successfully!');
    await db.close();
};

run().catch((err) => console.error(err));

