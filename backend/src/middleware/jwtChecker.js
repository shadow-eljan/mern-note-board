import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const jwtVerify = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({ message: "Not Authenticated. Please sign in. ARIGATO GOJAIMAS." });
        }

        // verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            return res.status(401).json({ message: "Invalid or expired token. Please sign in again." }); 
        }

        // find the user connected to token
        const user = await User.findById(decoded.userID).select("-password"); // do not return the password field

        if (!user) {
            return res.status(404).json({ message: "User not found." });
        };

        req.user = user;
        next();

    } catch (error) {
        console.log("Authentication error.")
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default jwtVerify;