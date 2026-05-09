import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import toast from 'react-hot-toast';

// SVG ICONS - TEGAK & PROFESIONAL
const IconPOS = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>;
const IconInventory = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const IconSettings = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const IconLogout = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 200, damping: 22 } }
};

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/user');
        setUser(response.data);
      } catch (error) {
        toast.error('Sesi Berakhir');
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch (e) {}
    localStorage.removeItem('token');
    toast.success('Keluar Sistem');
    navigate('/login');
  };

  if (loading) return (
    <div className="min-h-screen bg-white flex items-center justify-center font-bold text-[#0F172A] tracking-widest uppercase">
      Booting System...
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-36 text-slate-800 font-sans selection:bg-blue-600 selection:text-white">
      <main className="max-w-7xl mx-auto px-8 pt-20">
        
        {/* Header Section - No Top Navbar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.5em] mb-3 leading-none"></p>
            <h2 className="text-5xl font-bold text-[#0F172A] tracking-tighter uppercase">
              Namee<span className="text-blue-600">Nomen</span>
            </h2>
          </motion.div>
          
          <div className="flex items-center gap-4 bg-white border border-slate-200 px-6 py-3.5 rounded-2xl shadow-sm">
            <div className="w-10 h-10 bg-[#0F172A] rounded-xl flex items-center justify-center text-white font-black text-sm">
              {user?.name?.charAt(0) || 'F'}
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Verified Admin</p>
              <p className="text-xs font-bold text-[#0F172A] mt-1.5 uppercase tracking-tight">{user?.name || 'Fatimah'}</p>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {/* Main Module: Point of Sale */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -6 }}
            onClick={() => navigate('/pos')}
            className="md:col-span-2 md:row-span-2 bg-[#0F172A] p-12 rounded-[3.5rem] shadow-2xl flex flex-col justify-between cursor-pointer group relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-10 shadow-xl">
                <IconPOS />
              </div>
              <h3 className="text-4xl font-bold text-white tracking-tighter leading-none uppercase">
                Terminal <br/> Transaksi
              </h3>
              <p className="text-slate-400 text-sm mt-5 font-medium max-w-[220px]">Akses cepat sistem kasir dan manajemen penjualan retail.</p>
            </div>
            
            <div className="relative z-10 flex items-center gap-3 text-blue-500 font-black text-[10px] uppercase tracking-[0.3em]">
              Buka Layanan <span className="transition-transform group-hover:translate-x-3">→</span>
            </div>
            
            <div className="absolute right-0 bottom-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-20 -mb-20"></div>
          </motion.div>

          {/* Side Modules */}
          {[
            { title: 'Inventori', icon: <IconInventory />, path: '/produk', desc: 'Hardware & Software' },
            { title: 'Konfigurasi', icon: <IconSettings />, path: '/profile', desc: 'Setelan Sistem' },
            { title: 'Logistik', icon: <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v4h3"/><path d="M7 14 3 10"/><path d="M17 14v-4h-3"/><path d="M17 10 21 14"/><rect width="18" height="8" x="3" y="2" rx="2"/><path d="M12 10v4"/><path d="M12 18v4"/></svg>, path: '/pembelian', desc: 'Manajemen Stok' },
            { title: 'Log Out', icon: <IconLogout />, path: 'logout', desc: 'Akhiri Sesi' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6, borderColor: '#2563EB' }}
              onClick={() => item.path === 'logout' ? handleLogout() : navigate(item.path)}
              className="bg-white border border-slate-200 p-8 rounded-[3rem] shadow-sm cursor-pointer transition-all flex flex-col items-center text-center justify-center group"
            >
              <div className="w-14 h-14 bg-slate-50 text-[#0F172A] rounded-2xl flex items-center justify-center mb-6 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
                {item.icon}
              </div>
              <h3 className="font-bold text-[#0F172A] text-lg uppercase tracking-tight">{item.title}</h3>
              <p className="text-[9px] font-bold text-slate-400 mt-2.5 uppercase tracking-widest">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>

     
      <footer className="mt-20 pb-12 text-center opacity-20">
        <p className="text-[10px] font-black text-slate-900 uppercase tracking-[0.8em]">
          NameeNomen Development © 2026
        </p>
      </footer>
    </div>
  );
}

export default Dashboard;