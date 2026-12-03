import RateLimitedUI from '../components/RateLimitedUI'
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import Navbar from '../components/Navbar';
import NotesNotFound from '../components/NotesNotFound';
import useAuth from '../context/useAuth.js';
const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false); 
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { setUser } = useAuth();

    useEffect(()=>{
        const fetchNotes = async()=>{
            try {
                const res =await api.get("/notes");
                setNotes(res.data);
                setIsRateLimited(false);
            }catch (error) {
                if(error.response?.status === 429){
                    setIsRateLimited(true);
                }else if(error.response?.status === 401){
                    setUser(null);
                    navigate('/login', { replace: true });
                }else{
                    setIsRateLimited(false);
                    toast.error(error.response?.data?.message || "Failed to load Notes.");
                }
            }finally{
                    setLoading(false);
                };
        };
        fetchNotes();
    },[navigate, setUser]);

  return (
    <div className='min-h-screen'>
        <Navbar />

        {isRateLimited && <RateLimitedUI />}

        <div className='max-w-7xl mx-auto p-4 mt-6'>
            {loading && <div className="text-center text-primary py-10">Loading notes ... </div>}

            {notes.length === 0 && !isRateLimited && <NotesNotFound />}

            
            
            {notes.length > 0 && !isRateLimited && (
                <div className='grid grid-cols-1 md:grid-cols2 lg:grid-cols-3 gap-6'> 
                    {notes.map((note) => (
                        <NoteCard key={note._id} note ={note} setNotes={setNotes} />
            ))}
                </div>
            )}
        </div>
    </div>
  );
};

export default HomePage;