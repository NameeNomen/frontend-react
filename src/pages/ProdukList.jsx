import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import toast from 'react-hot-toast';

// KONSTANTA ALAMAT CLOUD (Ganti sesuai URL API lo)
const BASE_STORAGE_URL = 'https://laravel-api-main-zkgn5i.free.laravel.cloud/storage/produk/';

// SVG ICONS - PROFESSIONAL & TEGAK
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const IconBox = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const IconHome = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const IconPos = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>;
const IconUser = () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconUpload = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>;

function ProdukList() {
  const [produks, setProduks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [kategoriFilter, setkategoriFilter] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedProduk, setSelectedProduk] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [user, setUser] = useState(null);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1 });
  
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const fetchProduks = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const response = await api.get('/produks', {
        params: { 
          page, 
          search: search.trim() || null, 
          kategori: kategoriFilter || null 
        }
      });
      const resData = response.data;
      setProduks(resData.data || []);
      setMeta(resData.pagination || { current_page: 1, last_page: 1 });
    } catch (error) {
      toast.error('Gagal sinkronisasi data');
    } finally {
      setLoading(false);
    }
  }, [search, kategoriFilter]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/user');
        setUser(response.data);
      } catch (error) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    };
    fetchUser();
    fetchProduks(1);
  }, [navigate, fetchProduks]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const openDetail = (produk) => {
    setSelectedProduk(produk);
    setEditForm({ ...produk, new_gambar: null });
    setIsEditing(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setEditForm({ ...editForm, new_gambar: file });
  };

  const updateProduk = async () => {
    try {
      const formData = new FormData();
      formData.append('_method', 'PUT'); // Spoofing for Laravel PUT
      formData.append('nama_barang', editForm.nama_barang);
      formData.append('harga', editForm.harga);
      formData.append('kategori', editForm.kategori);
      formData.append('stok', editForm.stok || editForm.quantity);

      if (editForm.new_gambar) {
        formData.append('gambar', editForm.new_gambar);
      }

      await api.post(`/produks/${editForm.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success('Inventory Updated');
      setSelectedProduk(null);
      fetchProduks(meta.current_page);
    } catch (error) {
      toast.error('Gagal memperbarui data');
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-40 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* PROFESSIONAL NAV */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <div className="w-9 h-9 bg-[#0F172A] rounded-xl flex items-center justify-center text-white shadow-xl">
              <IconBox />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-[#0F172A]">NAMEE<span className="text-blue-600">NOMEN</span></h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:block text-right border-r border-slate-100 pr-6">
              <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-none">Petugas Aktif</p>
              <p className="text-xs font-black text-slate-700 mt-1 uppercase">{user?.name || 'Fatimah'}</p>
            </div>
            <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:opacity-50 transition-all">Logout</button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-16">
        <header className="mb-14">
          <h2 className="text-4xl font-black text-[#0F172A] uppercase tracking-tight">Katalog <span className="text-blue-600">Inventori</span></h2>
          <p className="text-slate-400 text-xs font-bold mt-2 uppercase tracking-[0.3em] opacity-60">Sistem Manajemen Elektronik v2.0</p>
        </header>

        {/* TOOLBAR: Search & Dropdown */}
        <section className="flex flex-col md:flex-row gap-5 mb-16">
          <div className="relative flex-1 group">
            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors">
              <IconSearch />
            </span>
            <input 
              type="text" 
              placeholder="Cari berdasarkan nama atau kode barang..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-white border border-slate-200 rounded-[1.5rem] outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all text-sm font-medium shadow-sm"
            />
          </div>

          <div className="relative md:w-72" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between px-8 py-5 bg-[#0F172A] text-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all"
            >
              <span>{kategoriFilter || 'Semua Kategori'}</span>
              <span className={`transition-transform duration-500 ${isDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }}
                  className="absolute left-0 right-0 mt-4 bg-white border border-slate-100 rounded-[1.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] z-50 overflow-hidden p-3"
                >
                  {['', 'Software', 'Hardware', 'Aksesoris'].map((kat) => (
                    <button 
                      key={kat}
                      onClick={() => { setkategoriFilter(kat); setIsDropdownOpen(false); }}
                      className="w-full text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-colors"
                    >
                      {kat || 'Tampilkan Semua'}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* RESPONSIVE GRID */}
        {loading ? (
          <div className="py-32 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] animate-pulse">Sinkronisasi Basis Data...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {produks.map((item) => (
              <motion.div 
                layout key={item.id}
                whileHover={{ y: -10 }}
                onClick={() => openDetail(item)}
                className="bg-white p-6 rounded-[3rem] border border-slate-50 shadow-sm hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all cursor-pointer group"
              >
                <div className="aspect-square bg-slate-50 rounded-[2.2rem] mb-8 flex items-center justify-center overflow-hidden shadow-inner">
                  {item.gambar ? (
                    <img 
                      src={`${BASE_STORAGE_URL}${item.gambar}?t=${new Date().getTime()}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                      alt="" 
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/300?text=No+Image'; }}
                    />
                  ) : (
                    <div className="opacity-10 text-slate-900 scale-[2]"><IconBox /></div>
                  )}
                </div>
                <div className="px-2">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">{item.kode_barang}</p>
                  <h3 className="font-bold text-[#0F172A] text-base mt-1 line-clamp-1 uppercase tracking-tight group-hover:text-blue-600 transition-colors">{item.nama_barang}</h3>
                  <div className="mt-8 flex justify-between items-center pt-6 border-t border-slate-50">
                    <p className="font-black text-blue-600 text-sm">Rp {parseInt(item.harga).toLocaleString('id-ID')}</p>
                    <span className="text-[9px] font-bold bg-slate-50 text-slate-400 px-3 py-1.5 rounded-lg uppercase">{item.kategori}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
        <div className="mt-20 flex justify-center items-center gap-4">
          <button disabled={meta.current_page === 1} onClick={() => fetchProduks(meta.current_page - 1)} className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all shadow-sm">←</button>
          <div className="h-14 px-10 bg-[#0F172A] text-white rounded-2xl flex items-center text-[11px] font-black tracking-[0.3em] uppercase shadow-2xl">
            {meta.current_page} / {meta.last_page}
          </div>
          <button disabled={meta.current_page === meta.last_page} onClick={() => fetchProduks(meta.current_page + 1)} className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center text-slate-400 hover:text-blue-600 transition-all shadow-sm">→</button>
        </div>
      </main>

      {/* SOLID BOTTOM NAV (NAVY THEME) */}
      <div className="fixed bottom-10 left-0 right-0 flex justify-center px-6 z-50">
        <nav className="bg-[#0F172A] shadow-[0_30px_60px_rgba(0,0,0,0.4)] rounded-full p-2.5 flex items-center gap-2 border border-white/5">
          <button onClick={() => navigate('/dashboard')} className="w-14 h-14 flex items-center justify-center rounded-full text-slate-500 hover:text-white transition-colors"><IconHome /></button>
          <button className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/40"><IconBox /></button>
          <button onClick={() => navigate('/pos')} className="w-14 h-14 flex items-center justify-center rounded-full text-slate-500 hover:text-white transition-colors"><IconPos /></button>
          <button onClick={() => navigate('/profile')} className="w-14 h-14 flex items-center justify-center rounded-full text-slate-500 hover:text-white transition-colors"><IconUser /></button>
        </nav>
      </div>

      {/* MODAL DETAIL & EDIT (RESPONSIVE) */}
      <AnimatePresence>
        {selectedProduk && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-[60] p-6">
            <motion.div initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} className="bg-white rounded-[4rem] p-12 max-w-4xl w-full shadow-2xl overflow-y-auto max-h-[95vh] relative">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black uppercase tracking-[0.2em] text-[#0F172A]">{isEditing ? 'Master Editor' : 'Product Profile'}</h2>
                <button onClick={() => setSelectedProduk(null)} className="font-black text-slate-300 hover:text-red-500 transition-colors uppercase text-xs tracking-widest">Close [Esc]</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-6">
                  <div className="aspect-square bg-slate-50 rounded-[3rem] flex items-center justify-center overflow-hidden shadow-inner relative">
                    {editForm.new_gambar ? (
                      <img src={URL.createObjectURL(editForm.new_gambar)} className="w-full h-full object-cover" />
                    ) : selectedProduk.gambar ? (
                      <img src={`${BASE_STORAGE_URL}${selectedProduk.gambar}`} className="w-full h-full object-cover" />
                    ) : (
                      <div className="opacity-10 scale-[2]"><IconBox /></div>
                    )}
                  </div>
                  
                  {isEditing && (
                    <div className="relative group">
                      <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                      <div className="w-full py-5 bg-blue-50 border-2 border-dashed border-blue-200 rounded-[1.5rem] flex items-center justify-center gap-4 text-blue-600 font-black text-xs uppercase tracking-widest group-hover:bg-blue-100 transition-all">
                        <IconUpload /> {editForm.new_gambar ? 'File Ready' : 'Update Visual'}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-8">
                  {!isEditing ? (
                    <div className="space-y-7">
                      <div>
                        <p className="text-[11px] font-black text-slate-300 uppercase tracking-widest leading-none mb-3">System Identity</p>
                        <p className="font-mono font-bold text-slate-500 text-sm tracking-tighter">{selectedProduk.kode_barang}</p>
                      </div>
                      <h3 className="text-3xl font-black text-[#0F172A] leading-tight uppercase tracking-tighter">{selectedProduk.nama_barang}</h3>
                      <p className="text-4xl font-black text-blue-600">Rp{parseInt(selectedProduk.harga).toLocaleString('id-ID')}</p>
                      <div className="flex gap-5">
                        <div className="bg-slate-50 px-6 py-4 rounded-2xl flex-1 border border-slate-100">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Available Stock</p>
                          <p className="font-black text-[#0F172A] text-lg">{selectedProduk.stok || selectedProduk.quantity}</p>
                        </div>
                        <div className="bg-blue-50 px-6 py-4 rounded-2xl flex-1 border border-blue-100">
                          <p className="text-[9px] font-bold text-blue-400 uppercase tracking-widest mb-1">Sector</p>
                          <p className="font-black text-blue-600 uppercase text-[11px] tracking-tighter">{selectedProduk.kategori}</p>
                        </div>
                      </div>
                      <button onClick={() => setIsEditing(true)} className="w-full py-5 bg-[#0F172A] text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">Modify Registry</button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div>
                        <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-1 mb-2 block">Serial Code (Locked)</label>
                        <input disabled value={editForm.kode_barang} className="w-full px-7 py-5 bg-slate-100 border-none rounded-2xl font-mono text-sm text-slate-400 cursor-not-allowed" />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-1 mb-2 block">Naming Label</label>
                        <input name="nama_barang" value={editForm.nama_barang} onChange={(e) => setEditForm({...editForm, nama_barang: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 font-bold text-sm" />
                      </div>
                      <div>
                        <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-1 mb-2 block">Market Sector</label>
                        <select value={editForm.kategori} onChange={(e) => setEditForm({...editForm, kategori: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 font-black text-[11px] uppercase tracking-widest">
                          <option value="Software">Software</option>
                          <option value="Hardware">Hardware</option>
                          <option value="Aksesoris">Aksesoris</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-1 mb-2 block">Valuation (IDR)</label>
                          <input type="number" name="harga" value={editForm.harga} onChange={(e) => setEditForm({...editForm, harga: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 font-black text-blue-600 text-sm" />
                        </div>
                        <div>
                          <label className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-1 mb-2 block">Unit Capacity</label>
                          <input type="number" name="stok" value={editForm.stok || editForm.quantity} onChange={(e) => setEditForm({...editForm, stok: e.target.value})} className="w-full px-7 py-5 bg-slate-50 border-none rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 font-bold text-sm" />
                        </div>
                      </div>
                      <div className="flex gap-4 pt-8">
                        <button onClick={updateProduk} className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-colors">Commit Update</button>
                        <button onClick={() => setIsEditing(false)} className="flex-1 py-5 bg-slate-100 text-slate-400 rounded-2xl font-black text-[11px] uppercase tracking-widest">Abort</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default ProdukList;