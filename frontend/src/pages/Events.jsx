import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Calendar, MapPin, Users, Search, Filter, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events');
      setEvents(data);
    } catch (error) {
      toast.error('Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = (event) => {
    if (!user) {
      toast.error('Please login to register');
      navigate('/login');
      return;
    }
    navigate(`/register/${event._id}`);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || event.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">Discover Events</h1>
          <p className="text-gray-500 mt-2 font-medium">Find and join the most exciting events on campus</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search events..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all outline-none font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-6 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm outline-none font-bold text-gray-700"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
            <option value="Workshop">Workshop</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse bg-white rounded-[40px] h-[500px] border border-gray-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredEvents.map((event) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={event._id}
                className="bg-white rounded-[40px] shadow-xl border border-gray-100 overflow-hidden flex flex-col group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="h-56 relative overflow-hidden">
                  <img
                    src={event.image 
                      ? (event.image.startsWith('http') ? event.image : `http://localhost:5000${event.image}`)
                      : "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=2070&auto=format&fit=crop"
                    }
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-6 right-6">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-black text-primary uppercase tracking-widest shadow-lg">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-primary transition-colors leading-tight">
                    {event.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-6 font-medium line-clamp-2">
                    {event.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-center text-sm font-medium text-gray-700">
                      <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center mr-3">
                        <Calendar className="w-4 h-4 text-primary" />
                      </div>
                      {new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                    </div>
                    <div className="flex items-center text-sm font-medium text-gray-700">
                      <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center mr-3">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      {event.venue}
                    </div>
                    <div className="flex items-center text-sm font-medium text-gray-700">
                      <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center mr-3">
                        <Users className="w-4 h-4 text-primary" />
                      </div>
                      {event.registeredCount} / {event.maxSeats} Registered
                    </div>
                  </div>

                  <div className="mt-auto">
                    <button
                      onClick={() => handleRegister(event)}
                      disabled={event.registeredCount >= event.maxSeats}
                      className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all flex items-center justify-center ${
                        event.registeredCount >= event.maxSeats
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-primary-dark shadow-lg hover:shadow-primary/30'
                      }`}
                    >
                      {event.registeredCount >= event.maxSeats ? 'Fully Booked' : (
                        <>
                          Register Now <ArrowRight className="ml-2 w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {!loading && filteredEvents.length === 0 && (
        <div className="text-center py-32">
          <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="text-gray-400 w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">No events found</h3>
          <p className="text-gray-500">Try adjusting your search or category filter</p>
        </div>
      )}
    </div>
  );
};

export default Events;
