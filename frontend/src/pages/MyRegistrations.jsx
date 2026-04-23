import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Ticket, Calendar, MapPin, Download, CheckCircle2, QrCode } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TicketModal from '../components/TicketModal';

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReg, setSelectedReg] = useState(null);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const { data } = await api.get('/registrations/my');
      setRegistrations(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewTicket = (reg) => {
    setSelectedReg(reg);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">My Registrations</h1>
          <p className="text-gray-500 mt-2 font-bold italic">Official entry passes and event history</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2].map(i => <div key={i} className="animate-pulse bg-white rounded-3xl h-64 border border-gray-100" />)}
        </div>
      ) : registrations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {registrations.map((reg) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key={reg._id}
              className="bg-white rounded-[40px] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row group relative"
            >
              {/* Event Info */}
              <div className="p-10 flex-1">
                <div className="flex items-center gap-2 mb-6">
                  <span className="flex items-center text-[10px] font-black text-green-700 bg-green-50 px-3 py-1 rounded-full uppercase tracking-widest border border-green-100">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Registered
                  </span>
                </div>
                
                <h3 className="text-3xl font-black text-gray-900 mb-4 group-hover:text-primary transition-colors leading-tight">
                  {reg.eventId.title}
                </h3>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center text-sm font-bold text-gray-600">
                    <Calendar className="w-5 h-5 mr-3 text-primary" />
                    {new Date(reg.eventId.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm font-bold text-gray-600">
                    <MapPin className="w-5 h-5 mr-3 text-primary" />
                    {reg.eventId.venue}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-[25px] p-6 mb-8 grid grid-cols-2 gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest border border-gray-100">
                  <div>
                    <span className="block text-gray-300 mb-1">Name</span>
                    <span className="text-gray-900">{reg.name}</span>
                  </div>
                  <div>
                    <span className="block text-gray-300 mb-1">Dept</span>
                    <span className="text-gray-900">{reg.department}</span>
                  </div>
                  <div>
                    <span className="block text-gray-300 mb-1">Course</span>
                    <span className="text-gray-900">{reg.course}</span>
                  </div>
                  <div>
                    <span className="block text-gray-300 mb-1">Group</span>
                    <span className="text-gray-900">{reg.group}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleViewTicket(reg)}
                  className="flex items-center text-primary font-black uppercase text-xs tracking-widest hover:underline underline-offset-4"
                >
                  <Download className="w-4 h-4 mr-2" /> View & Download Pass
                </button>
              </div>

              {/* Ticket/QR Area */}
              <div className="w-full md:w-56 p-10 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-dashed border-gray-200 relative bg-red-50/20">
                {/* Perforation holes simulation */}
                <div className="hidden md:block absolute -top-4 -left-4 w-8 h-8 bg-gray-50 rounded-full border border-gray-100" />
                <div className="hidden md:block absolute -bottom-4 -left-4 w-8 h-8 bg-gray-50 rounded-full border border-gray-100" />

                {reg.qrCode ? (
                  <div className="text-center">
                    <img src={reg.qrCode} alt="QR Ticket" className="w-36 h-36 mb-4 rounded-2xl border-4 border-white shadow-xl" />
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center justify-center">
                      <QrCode className="w-3 h-3 mr-1" /> Entry Pass
                    </p>
                  </div>
                ) : (
                  <div className="text-center opacity-30">
                    <Ticket className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Processing...</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-white rounded-[50px] border-2 border-dashed border-gray-100">
          <Ticket className="w-20 h-20 text-gray-100 mx-auto mb-6" />
          <h3 className="text-3xl font-black text-gray-900 mb-2">No registrations found</h3>
          <p className="text-gray-500 font-bold">Go to events page to explore and join!</p>
        </div>
      )}

      {/* Ticket Modal */}
      <AnimatePresence>
        {selectedReg && (
          <TicketModal 
            reg={selectedReg} 
            onClose={() => setSelectedReg(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyRegistrations;
