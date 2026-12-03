
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import api from "../lib/axios";
import useAuth from "../context/useAuth.js";
import GoogleLoginButton from "../components/GoogleLoginButton.jsx";

function AuthPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, loading, setUser } = useAuth();
    const googleLoginEnabled = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

    const isLogin = location.pathname !== "/register";

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading || submitting) return;

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name")?.toString().trim();
        const email = formData.get("email")?.toString().trim();
        const password = formData.get("password")?.toString();

        if (!email || !password || (!isLogin && !name)) {
            toast.error("Please fill all the fields.");
            return;
        }

        setSubmitting(true);
        try {
            if (!isLogin) {
                await api.post("/auth/register", { name, email, password });
            }
            const response = await api.post("/auth/login", { email, password });
            setUser(response.data.user);
            toast.success(isLogin ? "Signed in successfully." : "Account created successfully.");
            navigate("/", { replace: true });
        } catch (error) {
            toast.error(error.response?.data?.message || "Authentication failed. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Checking your session...</div>;
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="auth-page">
            <style>{`
                * {
                    box-sizing: border-box;
                }

                .auth-page {
                    min-height: 100vh;
                    background: #f8fbea;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 24px 16px;
                    font-family: inherit;
                }

                .auth-card {
                    width: 100%;
                    max-width: 420px;
                    background: white;
                    padding: 36px;
                    border: 1px solid #e8ecd9;
                    border-radius: 18px;
                    box-shadow: 0 12px 40px rgba(36,65,15,.06);
                }

                .brand {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    font-size: 23px;
                    font-weight: 750;
                    color: #398d0a;
                    margin-bottom: 32px;
                }

                .brand-icon {
                    width: 36px;
                    height: 36px;
                    display: grid;
                    place-items: center;
                    border-radius: 10px;
                    background: #398d0a;
                    color: white;
                }

                .brand span:last-child {
                    color: #202719;
                }

                .brand .green {
                    color: #398d0a;
                }

                .heading {
                    text-align: center;
                    margin-bottom: 26px;
                }

                .heading h1 {
                    font-size: 26px;
                    color: #202719;
                    margin: 0 0 9px;
                }

                .heading p {
                    color: #858b7e;
                    font-size: 14px;
                    margin: 0;
                }

                .tabs {
                    display: flex;
                    background: #f1f4e9;
                    padding: 5px;
                    border-radius: 10px;
                    margin-bottom: 22px;
                }

                .tabs button {
                    flex: 1;
                    padding: 11px;
                    border: none;
                    background: transparent;
                    border-radius: 7px;
                    color: #777e70;
                    font-weight: 600;
                    cursor: pointer;
                }

                .tabs button.active {
                    background: white;
                    color: #398d0a;
                    box-shadow: 0 2px 7px rgba(0,0,0,.07);
                }

                .divider {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin: 22px 0;
                    color: #a0a597;
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 1px;
                }

                .divider::before,
                .divider::after {
                    content: "";
                    flex: 1;
                    height: 1px;
                    background: #e9ecdf;
                }

                .form {
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .form-group label {
                    font-size: 13px;
                    font-weight: 650;
                    color: #343b2e;
                }

                .form-group input {
                    width: 100%;
                    height: 46px;
                    border: 1px solid #e0e5d8;
                    border-radius: 8px;
                    padding: 0 13px;
                    font-size: 14px;
                    outline: none;
                    background: white;
                    color: #252a21;
                }

                .form-group input:focus {
                    border-color: #398d0a;
                    box-shadow: 0 0 0 3px rgba(57,141,10,.09);
                }

                .form-group input::placeholder {
                    color: #b0b5a9;
                }

                .password-wrapper {
                    position: relative;
                }

                .password-wrapper input {
                    padding-right: 65px;
                }

                .password-toggle {
                    position: absolute;
                    right: 12px;
                    top: 50%;
                    transform: translateY(-50%);
                    border: none;
                    background: none;
                    color: #398d0a;
                    font-size: 12px;
                    font-weight: 650;
                    cursor: pointer;
                }

                .forgot {
                    display: flex;
                    justify-content: flex-end;
                    margin-top: -8px;
                }

                .forgot button {
                    border: none;
                    background: none;
                    color: #398d0a;
                    font-size: 12px;
                    font-weight: 600;
                    cursor: pointer;
                }

                .submit-btn {
                    width: 100%;
                    height: 48px;
                    border: none;
                    border-radius: 9px;
                    background: #398d0a;
                    color: white;
                    font-size: 14px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: .2s;
                }

                .submit-btn:hover {
                    background: #2e7607;
                    transform: translateY(-1px);
                }

                .footer {
                    text-align: center;
                    color: #858b7e;
                    font-size: 13px;
                    margin: 25px 0 0;
                }

                .footer button {
                    border: none;
                    background: none;
                    color: #398d0a;
                    font-weight: 700;
                    cursor: pointer;
                    margin-left: 5px;
                }

                .bottom-text {
                    color: #a1a795;
                    font-size: 11px;
                    text-align: center;
                    margin-top: 25px;
                }

                @media (max-width: 480px) {
                    .auth-card {
                        padding: 26px 20px;
                    }

                    .heading h1 {
                        font-size: 23px;
                    }
                }
            `}</style>

            <div className="auth-card">

                <div className="brand">
                    <div className="brand-icon">N</div>
                    <div>
                        Note<span className="green">Board</span>
                    </div>
                </div>

                <div className="heading">
                    <h1>
                        {isLogin ? "Welcome back!" : "Create your account"}
                    </h1>
                    <p>
                        {isLogin
                            ? "Your thoughts are waiting for you."
                            : "Start organizing your thoughts today."}
                    </p>
                </div>

                <div className="tabs">
                    <button
                        type="button"
                        className={isLogin ? "active" : ""}
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        className={!isLogin ? "active" : ""}
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>
                </div>

                {googleLoginEnabled && (
                    <>
                        <div className="divider">OR CONTINUE WITH GOOGLE</div>
                        <GoogleLoginButton />
                        <div className="divider">OR CONTINUE WITH EMAIL</div>
                    </>
                )}

                <form className="form" onSubmit={handleSubmit}>

                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="name">Full name</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                autoComplete="name"
                                required
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                autoComplete={isLogin ? "current-password" : "new-password"}
                                minLength={6}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="submit-btn" disabled={submitting}>
                        {submitting ? "Please wait..." : isLogin ? "Sign In →" : "Create Account →"}
                    </button>
                </form>

                <p className="footer">
                    {isLogin
                        ? "Don't have an account?"
                        : "Already have an account?"}

                    <button
                        type="button"
                        onClick={() => navigate(isLogin ? "/register" : "/login")}
                    >
                        {isLogin ? "Create account" : "Sign in"}
                    </button>
                </p>
            </div>

            <p className="bottom-text">
                Made for your thoughts. Built for your productivity.
            </p>
        </div>
    );
}

export default AuthPage;
