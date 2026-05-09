import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

function AddProduk() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nama_barang: '',
    kode_barang: '',
    harga: '',
    quantity: '',
    deskripsi: '',
    kategori: 'Hardware' // Default kategori
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Kirim ke backend Laravel lo
      await api.post('/produk', formData);
      toast.success('Produk baru berhasil didaftarkan!');
      navigate('/produk'); // Balik ke list
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal nambah barang. Cek koneksi!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 sm:p-10 font-sans text-slate-700">
      <div className="max-w-3xl mx-auto">
        
        {/* Tombol Kembali & Judul */}
        <div className="flex items-center gap-4 mb-10">
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => navigate('/produk')}
            className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center shadow-sm text-slate-400 hover:text-blue-500 transition-colors"
          >
            ←
          </motion.button>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight italic uppercase">
            Tambah <span className="text-blue-500">Barang Baru</span>
          </h1>
        </div>

        {/* Form Card dengan Animasi Smooth */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-xl shadow-blue-100/50 border border-white"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nama Barang */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Nama Barang</label>
                <input
                  required
                  name="nama_barang"
                  value={formData.nama_barang}
                  onChange={handleChange}
                  placeholder="Contoh: Intel Core i9 14900K"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium text-sm"
                />
              </div>

              {/* Kode Barang */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Kode Barang</label>
                <input
                  required
                  name="kode_barang"
                  value={formData.kode_barang}
                  onChange={handleChange}
                  placeholder="Contoh: HW-001"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium text-sm"
                />
              </div>

              {/* Harga */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Harga (Rp)</label>
                <input
                  required
                  type="number"
                  name="harga"
                  value={formData.harga}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium text-sm font-mono"
                />
              </div>

              {/* Stok / Quantity */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Jumlah Stok</label>
                <input
                  required
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="0"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Kategori Dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Kategori</label>
              <select
                name="kategori"
                value={formData.kategori}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all font-bold text-sm appearance-none cursor-pointer"
              >
                <option value="Hardware">Hardware (Komponen Fisik)</option>
                <option value="Software">Software (Lisensi/Aplikasi)</option>
                <option value="Aksesoris">Aksesoris</option>
              </select>
            </div>

            {/* Deskripsi */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Deskripsi Produk (Opsional)</label>
              <textarea
                name="deskripsi"
                rows="3"
                value={formData.deskripsi}
                onChange={handleChange}
                placeholder="Jelaskan spesifikasi singkat..."
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium text-sm resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              type="submit"
              className={`w-full py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl ${
                loading 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-blue-500 text-white shadow-blue-100 hover:bg-blue-600'
              }`}
            >
              {loading ? 'Sedang Menyimpan...' : 'Simpan ke Inventori'}
            </motion.button>

          </form>
        </motion.div>

        <footer className="mt-10 text-center">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest italic">
            NameeNomen Admin Engine v2.0
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AddProduk;