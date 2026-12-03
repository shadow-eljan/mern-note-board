import { LogOutIcon, PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'react-hot-toast'
import useAuth from '../context/useAuth.js'

const Navbar = () => {
  const { user, logout } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)
  const navigate = useNavigate()

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      toast.success('Signed out successfully.')
      navigate('/login', { replace: true })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to sign out. Please try again.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header className="w-full bg-base-300 border-b border-base-content/10">
      <div className = "w-full max-w-6xl mx-auto p-4">
            <div className= "flex justify-between items-center">
                <h1 className="text-3xl font-bold text-primary font-mono tracking-tight">Note Board</h1>
                <div className = "flex items-center gap-4">
                {user?.name && <span className="hidden sm:inline">{user.name}</span>}
                <Link to="/create" className="btn btn-accent">
                <PlusIcon className="size-5" />Create Note</Link>
                <button type="button" className="btn btn-ghost" onClick={handleLogout} disabled={loggingOut}>
                  <LogOutIcon className="size-5" />{loggingOut ? 'Signing out...' : 'Sign out'}
                </button>
            </div>
            </div>
            
        </div>
    </header>
  );

}

export default Navbar