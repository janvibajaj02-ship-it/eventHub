import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Calendar, PlusCircle, LayoutDashboard, Ticket } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg">
                <Calendar className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-primary tracking-tight">EVENT HUB</span>
            </Link>
            
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <Link to="/events" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                Events
              </Link>
              {user?.role === 'organizer' && (
                <>
                  <Link to="/create-event" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                    Create Event
                  </Link>
                  <Link to="/organizer" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                    Dashboard
                  </Link>
                </>
              )}
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                    Admin Panel
                  </Link>
                  <Link to="/organizer" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                    Registrations
                  </Link>
                </>
              )}
              {user?.role === 'student' && (
                <Link to="/my-events" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  My Registrations
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="flex items-center space-x-3 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 overflow-hidden">
                    {user.profilePic ? (
                      <img src={`http://localhost:5000${user.profilePic}`} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-primary font-black uppercase">{user.name[0]}</span>
                    )}
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-black text-gray-900 group-hover:text-primary transition-colors">{user.name}</div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{user.role}</div>
                  </div>
                </Link>
                <button 
                  onClick={logout}
                  className="p-3 rounded-xl text-gray-400 hover:bg-red-50 hover:text-primary transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-md"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
