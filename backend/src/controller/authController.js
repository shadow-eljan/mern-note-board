import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from 'google-auth-library';
import Note from "../models/Note.js";
import Session from "../models/Session.js";

const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const registerUser = async (req, res) => {
    try {
        // get user data
        const { name, email, password } = req.body;

        const normalizedName = name?.trim();
        const normalizedEmail = email?.trim().toLowerCase();

        if (!normalizedName || !normalizedEmail || !password) {
            return res.status(400).json({ message: "Please fill all the fields" });
        }

        if (!isValidEmail(normalizedEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address."
            });
        }



        // check password length
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        // check if user already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        //Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Create a new user
        const newUser = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword
        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });
    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        res.status(500).json({
            message: "Internal server error."
        });
    };
};
const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    };
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const normalizedEmail = email?.trim().toLowerCase();
        // check info
        if (!normalizedEmail || !password) {
            return res.status(400).json({ message: "Please fill all the fields." });
        }
        if (!isValidEmail(normalizedEmail)) {
            return res.status(400).json({
                message: "Please provide a valid email address."
            });
        }

        // check if user exists
        const user = await User.findOne({ email: normalizedEmail });
        if (!user || !user.password) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        // check password
        const isCorrectPassword = await bcrypt.compare(password, user.password);
        if (!isCorrectPassword) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const session = await Session.create({
            user: user._id,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000)
        });

        // if user exists and password is correct, generate a JWT token
        const token = jwt.sign(
            {
                userID: user._id.toString(),
                sessionID: session._id.toString(),
            },

            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // send the token to the client through HttpOnly cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 3600000 // 1 hour
        });

        // respond to frontend
        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

const getCurrentUser = (req, res) => {
    res.status(200).json({
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            avatar: req.user.avatar
        }
    });
};

const logoutUser = async (req, res) => {

    try {
        await Session.findOneAndDelete({
            _id: req.session._id,
            user: req.user._id
        });

        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/'
        });
        res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        console.error("Logout error:", error);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};

// google login
const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

const googleLogin = async (req, res) => {
    let session;
    try {
        const { credential } = req.body;
        if (!credential) {
            return res.status(400).json({ message: "Google credential is required." });
        }

        // Verify the Google ID token
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        })
        const payload = ticket.getPayload();

        const { sub, email, email_verified, name, picture } = payload;

        if (!email || !email_verified || !sub) {
            return res.status(401).json({
                message: "Google account verification failed."
            });
        }

        console.log("Verified Google user:", email);

        // search for user in database
        let user = await User.findOne({ googleId: sub });
        if (!user) {
            // check if same email is in use
            const existingEmail = await User.findOne({ email: email.toLowerCase().trim() });

            if (existingEmail) {
                return res.status(400).json({
                    message: "An account with this email already exists. Please log in using your existing credentials."
                });
            }

            // if no user and email found, Create new user
            user = await User.create({
                name,
                email: email.toLowerCase().trim(),
                googleId: sub,
                avatar: picture || ""
            });
        }


        // create session for the user
        session = await Session.create({
            user: user._id,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hour from now 
        });

        // Generate a JWT token for the new user
        token = jwt.sign(
            {
                userID: user._id.toString(),
                sessionID: session._id.toString(),
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );



        // send the token to the client through HttpOnly cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 3600000 // 1 hour
        });

        res.status(200).json({
            message: "Google login successful.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });

    } catch (error) {
        console.error("Google login error:", error);

        if (session) {
            try {
                await Session.findByIdAndDelete(session._id);
            } catch (cleanupError) {
                console.error("Session cleanup failed:", cleanupError);
            }
        }

        return res.status(500).json({
            message: "Internal server error."
        });
    }
};

const deleteAccount = async (req, res) => {
    try {

        const userId = req.user._id;
        //delete all notes of user
        await Note.deleteMany({ user: userId });

        // delete session
        await Session.findOneAndDelete({
            _id: req.session._id,
            user: userId
        });

        //delete user account
        await User.findByIdAndDelete(userId);

        // clear cookie
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/'
        });

        res.status(200).json({ message: "Account and associated notes deleted successfully." });

    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export { registerUser, getUsers, loginUser, getCurrentUser, logoutUser, googleLogin, deleteAccount };