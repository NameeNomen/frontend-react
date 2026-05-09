import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from '../services/api';
import toast from 'react-hot-toast';

function Register(){
  const [formData, setFormData] = useState({
    name:'',
    email:'',
    password: '',
    password_confirmation:''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };
  const handleRegister = async (e) =>{
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/register', formData);
      toast.success('Register berhasil: silahkan login');
      navigate('/login');
    } catch (error) {
      console.error(error);
      const message = error.response?.data?.message ||
                      error.response?.data?.errors?.email?.[0]||
                      'registerasi gagal';
      toast.error(message);

    }finally{
      setLoading(false);
    }
  };
  return(
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="password_confirmation">Confirm Password:</label>
          <input type="password" id="password_confirmation" name="password_confirmation" value={formData.password_confirmation} onChange={handleChange} required />
        </div>
        <button type="submit" disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
      </form>
    </div>
  );
}
export default Register;