import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "./context/AuthContext.jsx";
import App from './App.jsx';
import "./index.css";

const app = (
    <BrowserRouter>
        <AuthProvider>
            <App />
        </AuthProvider>
    </BrowserRouter>
);

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {googleClientId ? (
            <GoogleOAuthProvider clientId={googleClientId}>
                {app}
            </GoogleOAuthProvider>
        ) : app}
    </StrictMode>
);