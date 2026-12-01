
import { useState } from "react";

function AuthPage() {
    const [mode, setMode] = useState("login");
    const [showPassword, setShowPassword] = useState(false);

    const isLogin = mode === "login";

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Authentication submitted");
    };

    const handleGoogleLogin = () => {
        console.log("Google login");
    };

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

                .google-btn {
                    width: 100%;
                    height: 48px;
                    border: 1px solid #e3e6dc;
                    border-radius: 9px;
                    background: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-size: 14px;
                    font-weight: 600;
                    cursor: pointer;
                    color: #30352b;
                    transition: .2s;
                }

                .google-btn:hover {
                    background: #f9faf6;
                    border-color: #b6cba6;
                }

                .divider {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin: 25px 0;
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
                        onClick={() => setMode("login")}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        className={!isLogin ? "active" : ""}
                        onClick={() => setMode("register")}
                    >
                        Register
                    </button>
                </div>

                <button
                    type="button"
                    className="google-btn"
                    onClick={handleGoogleLogin}
                >
                    <svg width="20" height="20" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.5 0 6.3 1.2 8.5 3.3l6.3-6.3C34.9 2.5 29.9.5 24 .5 15 .5 7.3 5.7 3.5 13.3l7.4 5.7C12.7 13.1 17.9 9.5 24 9.5Z" />
                        <path fill="#4285F4" d="M46.1 24.5c0-1.5-.1-3-.4-4.5H24v9h12.4c-.6 2.9-2.2 5.4-4.6 7l7.2 5.6c4.2-3.9 7.1-9.8 7.1-17.1Z" />
                        <path fill="#FBBC05" d="M10.9 28.9a14.5 14.5 0 0 1 0-9.8l-7.4-5.7a23.5 23.5 0 0 0 0 21.2l7.4-5.7Z" />
                        <path fill="#34A853" d="M24 47.5c6.4 0 11.8-2.1 15.8-5.9l-7.2-5.6c-2 1.3-4.6 2.1-8.6 2.1-6.1 0-11.3-3.6-13.1-9l-7.4 5.7c3.8 7.7 11.5 12.7 20.5 12.7Z" />
                    </svg>
                    Continue with Google
                </button>

                <div className="divider">
                    OR CONTINUE WITH EMAIL
                </div>

                <form className="form" onSubmit={handleSubmit}>

                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="name">Full name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                required
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                minLength={8}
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

                    {isLogin && (
                        <div className="forgot">
                            <button type="button">
                                Forgot password?
                            </button>
                        </div>
                    )}

                    <button type="submit" className="submit-btn">
                        {isLogin ? "Sign In →" : "Create Account →"}
                    </button>
                </form>

                <p className="footer">
                    {isLogin
                        ? "Don't have an account?"
                        : "Already have an account?"}

                    <button
                        type="button"
                        onClick={() => setMode(isLogin ? "register" : "login")}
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
