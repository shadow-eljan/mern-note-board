import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../lib/axios';
import AuthContext from './authContext';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const response = await api.get('/auth/me');
                setUser(response.data.user);
            } catch (error) {
                if (error.response?.status === 401) {
                    setUser(null);
                } else {
                    toast.error(error.response?.data?.message || 'Unable to verify your session.');
                }
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    const logout = async () => {
        await api.post('/auth/logout');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
