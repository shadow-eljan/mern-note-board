import { Navigate, Route, Routes } from 'react-router';
import { Toaster } from 'react-hot-toast';
import CreatePage from "./pages/CreatePage.jsx";
import HomePage from './pages/HomePage.jsx';
import NoteDetailPage from './pages/NoteDetailPage.jsx';
import AuthPage from "./pages/AuthPage.jsx";
import ProtectedRoute from './components/ProtectedRoute.jsx';

const App = () => {
    return (
        <div data-theme="lemonade" className='min-h-screen w-full'>
            <Routes>
                <Route path="/login" element={<AuthPage />} />
                <Route path="/register" element={<AuthPage />} />
                <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
                <Route path="/create" element={<ProtectedRoute><CreatePage /></ProtectedRoute>} />
                <Route path="/notes/:id" element={<ProtectedRoute><NoteDetailPage /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster position="top-center" />
        </div>
    );
};

export default App;