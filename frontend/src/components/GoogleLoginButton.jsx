import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router";
import { toast } from "react-hot-toast";
import api from "../lib/axios";
import useAuth from "../context/useAuth.js";

const GoogleLoginButton = () => {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const handleGoogleSuccess = async (credentialResponse) => {
        if (!credentialResponse.credential) {
            toast.error("Google sign-in did not return a credential.");
            return;
        }

        try {
            const response = await api.post("/auth/google", {
                credential: credentialResponse.credential,
            });
            setUser(response.data.user);
            toast.success("Signed in with Google.");
            navigate("/", { replace: true });
        } catch (error) {
            toast.error(error.response?.data?.message || "Google sign-in failed. Please try again.");
        }
    };

    const handleGoogleError = () => {
        toast.error("Google sign-in failed. Please try again.");
    };

    return (
        <div className="flex justify-center">
            <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
            />
        </div>
    );
};

export default GoogleLoginButton;