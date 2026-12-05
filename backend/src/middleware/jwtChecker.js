import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Session from "../models/Session.js";

const jwtVerify = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({ message: "Not authenticated. Please sign in." });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch {
            return res.status(401).json({ message: "Invalid or expired token. Please sign in again." });
        }

        // Check whether the JWT contains the required IDs
        if (!decoded.userID || !decoded.sessionID) {
            return res.status(401).json({
                message: "Invalid session."
            });
        }

        const session = await Session.findOne({
            _id: decoded.sessionID,
            user: decoded.userID,
            expiresAt: { $gt: new Date() } // Check if the session has not expired
        })

        if (!session) {
            return res.status(401).json({ message: "Session expired. Please sign in again." });
        }

        // find the user connected to token
        const user = await User.findById(decoded.userID).select("-password"); // do not return the password field

        if (!user) {
            return res.status(401).json({ message: "Your account is no longer available. Please sign in again." });
        };

        req.user = user;
        req.session = session;
        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default jwtVerify;