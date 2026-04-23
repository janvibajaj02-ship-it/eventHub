import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { Check, X, AlertCircle, BarChart3, Users, Calendar, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', registrations: 120 },
  { name: 'Feb', registrations: 210 },
  { name: 'Mar', registrations: 450 },
  { name: 'Apr', registrations: 890 },
  { name: 'May', registrations: 600 },
  { name: 'Jun', registrations: 1050 },
];

const AdminDashboard = () => {
  const [pendingEvents, setPendingEvents] = useState([]);
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [stats, setStats] = useState({ users: 0, events: 0, registrations: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [eventsRes, regRes] = await Promise.all([
        api.get('/events/pending'),
        api.get('/registrations/all'),
      ]);
      setPendingEvents(eventsRes.data);
      setRecentRegistrations(regRes.data || []);
      setStats({ users: 1240, events: 18, registrations: 3420 });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      await api.put(`/events/${action}/${id}`);
      toast.success(`Event ${action}ed!`);
      fetchData();
    } catch (error) {
      toast.error('Action failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 flex items-center">
            <ShieldCheck className="w-10 h-10 mr-4 text-primary" /> Admin Portal
          </h1>
          <p className="text-gray-500 mt-2">Manage events and platform analytics</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center">
          <div className="bg-red-50 p-4 rounded-2xl mr-6">
            <Users className="w-8 h-8 text-primary" />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Users</div>
            <div className="text-3xl font-black text-gray-900">{stats.users}</div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center">
          <div className="bg-blue-50 p-4 rounded-2xl mr-6">
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Events</div>
            <div className="text-3xl font-black text-gray-900">{stats.events}</div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center">
          <div className="bg-green-50 p-4 rounded-2xl mr-6">
            <BarChart3 className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Registrations</div>
            <div className="text-3xl font-black text-gray-900">{stats.registrations}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Graph Section */}
        <div className="lg:col-span-2 bg-white p-8 rounded-4xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" /> Registration Trends
            </h3>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Last 6 Months</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9e1b32" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#9e1b32" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Area type="monotone" dataKey="registrations" stroke="#9e1b32" strokeWidth={3} fillOpacity={1} fill="url(#colorReg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats sidebar */}
        <div className="space-y-6">
          <div className="bg-primary p-8 rounded-4xl text-white shadow-xl shadow-primary/20 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-red-100 font-bold text-xs uppercase tracking-widest mb-2">System Health</h4>
              <div className="text-3xl font-black mb-4">Optimal</div>
              <p className="text-sm text-red-100/80 leading-relaxed">All services are running smoothly. Database connection is stable.</p>
            </div>
            <ShieldCheck className="absolute -bottom-4 -right-4 w-32 h-32 text-white/5" />
          </div>
          
          <div className="bg-white p-8 rounded-4xl border border-gray-100 shadow-sm">
            <h4 className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-4">Pending Tasks</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-700">Event Approvals</span>
                <span className="bg-red-50 text-primary px-2 py-1 rounded-lg text-xs font-black">{pendingEvents.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-700">Support Tickets</span>
                <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg text-xs font-black">0</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
        <AlertCircle className="w-6 h-6 mr-3 text-orange-500" /> Pending Approvals
      </h2>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="animate-pulse bg-white rounded-3xl h-32 border border-gray-100" />
          ))}
        </div>
      ) : pendingEvents.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {pendingEvents.map((event) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={event._id}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-6 flex-1">
                <img 
                  src={event.image ? `http://localhost:5000${event.image}` : "https://via.placeholder.com/100"} 
                  className="w-24 h-24 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{event.description.substring(0, 100)}...</p>
                  <div className="flex gap-4 text-xs font-semibold text-gray-400">
                    <span>BY: {event.createdBy?.name}</span>
                    <span>•</span>
                    <span>{event.category}</span>
                    <span>•</span>
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleAction(event._id, 'approve')}
                  className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-2xl transition-all shadow-lg shadow-green-100"
                >
                  <Check className="w-6 h-6" />
                </button>
                <button
                  onClick={() => handleAction(event._id, 'reject')}
                  className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-2xl transition-all shadow-lg shadow-red-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 text-lg">No pending event approvals.</p>
        </div>
      )}

      {/* Recent Registrations Section */}
      <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center mt-16">
        <Users className="w-6 h-6 mr-3 text-blue-500" /> Recent Student Registrations
      </h2>
      <div className="bg-white rounded-4xl border border-gray-100 shadow-sm overflow-hidden mb-16">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Student</th>
              <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Event</th>
              <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Department</th>
              <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recentRegistrations.length > 0 ? recentRegistrations.map((reg) => (
              <tr key={reg._id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-4">
                  <div className="font-bold text-gray-900">{reg.name}</div>
                  <div className="text-xs text-gray-400">{reg.email}</div>
                </td>
                <td className="px-8 py-4 font-bold text-gray-700">{reg.eventId?.title}</td>
                <td className="px-8 py-4 text-xs font-black text-gray-400 uppercase">{reg.department}</td>
                <td className="px-8 py-4">
                  <span className="bg-green-50 text-green-700 text-[10px] font-black px-2 py-1 rounded-lg uppercase">
                    {reg.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" className="px-8 py-12 text-center text-gray-400 font-bold">No registrations found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
