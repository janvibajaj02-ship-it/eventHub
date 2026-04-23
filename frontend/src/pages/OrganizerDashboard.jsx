import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { Users, Calendar, Check, X, Eye, FileText, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events/organizer');
      setEvents(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRegistrations = async (eventId) => {
    try {
      const { data } = await api.get(`/registrations/event/${eventId}`);
      setRegistrations(data);
      setSelectedEvent(eventId);
    } catch (error) {
      toast.error('Failed to fetch registrations');
    }
  };

  const handleRegAction = async (regId, action) => {
    try {
      await api.put(`/registrations/${action}/${regId}`);
      toast.success(`Registration ${action}ed!`);
      fetchRegistrations(selectedEvent);
      fetchEvents(); // Refresh event list to update counts
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const handleDeleteRegistration = async (regId) => {
    if (window.confirm('Are you sure you want to delete this student registration?')) {
      try {
        await api.delete(`/registrations/${regId}`);
        toast.success('Registration deleted');
        fetchRegistrations(selectedEvent);
        fetchEvents(); // Refresh event list to update counts
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-12">Organizer Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* My Events List */}
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary" /> My Hosted Events
          </h2>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="animate-pulse bg-white rounded-2xl h-24 border border-gray-100" />)}
            </div>
          ) : events.length > 0 ? (
            events.map(event => (
              <button
                key={event._id}
                onClick={() => fetchRegistrations(event._id)}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all ${
                  selectedEvent === event._id 
                  ? 'border-primary bg-red-50 shadow-lg' 
                  : 'border-gray-100 bg-white hover:border-red-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                    event.status === 'approved' ? 'bg-green-100 text-green-700' : 
                    event.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {event.status}
                  </span>
                  <span className="text-xs text-gray-400">{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-gray-900 truncate">{event.title}</h3>
                <div className="flex items-center mt-3 text-sm text-gray-500">
                  <Users className="w-4 h-4 mr-1" />
                  {event.registeredCount} / {event.maxSeats} Registered
                </div>
              </button>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-gray-100">
              <p className="text-gray-400">No events created yet.</p>
            </div>
          )}
        </div>

        {/* Registration Management */}
        <div className="lg:col-span-2">
          {selectedEvent ? (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-primary" /> Registration Requests
                </h2>
                <div className="text-sm font-medium text-gray-400">
                  Event ID: {selectedEvent.substring(18)}
                </div>
              </div>

              {registrations.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  <AnimatePresence>
                    {registrations.map((reg) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={reg._id}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-bold text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            {reg.userId.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-gray-900">{reg.name}</div>
                            <div className="text-sm text-gray-500">{reg.email}</div>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                              <span>Course: {reg.course}</span>
                              <span>Ph: {reg.contactNo}</span>
                              <span>Dept: {reg.department}</span>
                              <span>Grp: {reg.group}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="text-xs font-bold px-3 py-1 rounded-full uppercase bg-green-100 text-green-700">
                            Registered
                          </div>
                          <button
                            onClick={() => handleDeleteRegistration(reg._id)}
                            className="p-2 text-gray-400 hover:text-primary hover:bg-red-50 rounded-xl transition-all"
                            title="Delete Student Registration"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>

                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-24 bg-white rounded-4xl border-2 border-dashed border-gray-100">
                  <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="text-gray-300 w-8 h-8" />
                  </div>
                  <p className="text-gray-400 font-medium">No registrations yet for this event.</p>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-gray-50 rounded-4xl border-2 border-dashed border-gray-200">
              <Eye className="w-12 h-12 text-gray-300 mb-4" />
              <p className="text-gray-400 font-bold text-lg">Select an event to view registrations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
