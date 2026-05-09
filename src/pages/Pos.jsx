import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

function Pos() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/produks');
        setProducts(response.data);
      } catch (error) {
        toast.error('Gagal mengambil data produk');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    toast.success(`${product.nama_produk} ditambahkan`);
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.harga_jual * item.qty), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return toast.error('Keranjang masih kosong');
    try {
      // Logika simpan pesanan sesuai modul
      await api.post('/pesanan', { items: cart, total: totalPrice });
      toast.success('Transaksi Berhasil!');
      setCart([]);
      navigate('/dashboard');
    } catch (error) {
      toast.error('Checkout gagal');
    }
  };

  if (loading) return <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center text-cyan-500 font-mono">INITIALIZING_POS...</div>;

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-gray-300 font-mono p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Produk List */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6 border-b border-cyan-900/50 pb-4">
            <h2 className="text-2xl font-black text-white uppercase tracking-widest">Hardware_Catalog</h2>
            <button onClick={() => navigate('/dashboard')} className="text-sm text-cyan-500 hover:underline">&lt; BACK_TO_CONTROL_PANEL</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map(product => (
              <div key={product.id} className="bg-[#121214] border border-gray-800 p-4 hover:border-cyan-500/50 transition-all cursor-pointer" onClick={() => addToCart(product)}>
                <div className="text-3xl mb-2">📟</div>
                <h4 className="font-bold text-white uppercase">{product.nama_produk}</h4>
                <p className="text-cyan-400 text-sm">Rp {product.harga_jual.toLocaleString()}</p>
                <p className="text-gray-500 text-xs mt-2 italic">Stock: {product.stok}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cart / Terminal Checkout */}
        <div className="bg-[#0F172A] border-l border-cyan-500/30 p-6 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
          <h2 className="text-xl font-black text-cyan-400 mb-6 uppercase tracking-widest border-b border-cyan-900 pb-2">Terminal_Cart</h2>
          <div className="space-y-4 mb-8 max-h-[400px] overflow-y-auto">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm border-b border-gray-800 pb-2">
                <span>{item.nama_produk} (x{item.qty})</span>
                <span className="text-cyan-400">Rp {(item.harga_jual * item.qty).toLocaleString()}</span>
              </div>
            ))}
            {cart.length === 0 && <p className="text-gray-600 italic">Empty_Queue...</p>}
          </div>
          <div className="border-t border-cyan-500/50 pt-4">
            <div className="flex justify-between text-xl font-black text-white mb-6 uppercase">
              <span>Total:</span>
              <span className="text-cyan-400">Rp {totalPrice.toLocaleString()}</span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-black font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]"
            >
              Execute_Transaction
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Pos;