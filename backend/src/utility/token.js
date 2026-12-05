
import crypto from 'crypto';
import jwt from 'jsonwebtoken';

const generateRefreshToken = () => {
    return crypto.randomBytes(64).toString('hex');
};

const hashRefreshToken = (token) => {
    return crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');
};

const generateAccessToken = (userID, sessionID) => {
    return jwt.sign(
        { userID, sessionID },
        process.env.JWT_SECRET,
        { expiresIn: '15m' }
    );
};

export {
    generateRefreshToken,
    hashRefreshToken,
    generateAccessToken
};
