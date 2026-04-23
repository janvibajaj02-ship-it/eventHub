import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Shield, School, Smartphone, Hash, Calendar, LogOut } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const stats = [
    { label: 'Member Since', value: new Date(user.createdAt || Date.now()).toLocaleDateString(), icon: Calendar },
    { label: 'Role', value: user.role.toUpperCase(), icon: Shield },
    { label: 'Account Type', value: user.googleId ? 'Google SSO' : 'Standard', icon: User },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
        >
          {/* Header/Cover */}
          <div className="h-48 bg-primary relative">
            <div className="absolute -bottom-16 left-10">
              <div className="w-32 h-32 rounded-3xl bg-white p-1 shadow-2xl overflow-hidden border-4 border-white">
                {user.profilePic ? (
                  <img src={`http://localhost:5000${user.profilePic}`} alt="Profile" className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <div className="w-full h-full bg-red-50 flex items-center justify-center text-primary text-4xl font-black">
                    {user.name[0]}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-20 pb-10 px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl font-black text-gray-900 mb-1">{user.name}</h1>
                <p className="text-gray-500 font-bold flex items-center">
                  <Mail className="w-4 h-4 mr-2" /> {user.email}
                </p>
              </div>
              <button 
                onClick={logout}
                className="flex items-center px-6 py-3 bg-red-50 text-primary font-black uppercase tracking-widest text-xs rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm"
              >
                <LogOut className="w-4 h-4 mr-2" /> Logout Account
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {stats.map((stat, i) => (
                <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <stat.icon className="w-6 h-6 text-primary mb-3" />
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</div>
                  <div className="text-lg font-black text-gray-900">{stat.value}</div>
                </div>
              ))}
            </div>

            {user.role === 'student' && (
              <div className="mt-12 bg-white border border-gray-100 rounded-3xl p-8">
                <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center">
                  <School className="w-6 h-6 mr-3 text-primary" /> Academic Profile
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 shrink-0">
                      <Hash className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Roll Number</div>
                      <div className="font-black text-gray-800">{user.rollNo || 'Not Provided'}</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 shrink-0">
                      <Smartphone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Phone Number</div>
                      <div className="font-black text-gray-800">{user.phone || 'Not Provided'}</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 shrink-0">
                      <School className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Department</div>
                      <div className="font-black text-gray-800">{user.department || 'Not Provided'}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
