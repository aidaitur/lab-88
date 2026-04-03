import path from 'path';

const rootPath = __dirname;

const config = {
    rootPath,
    publicPath: path.join(rootPath, '..', 'public'),
    db: 'mongodb://localhost/forum',
    jwtSecret: 'super_secret_key_123',
};

export default config;