import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/admin/login', formData);
      
      // Save the "Badge" (Token) in the browser's local storage
      localStorage.setItem('userInfo', JSON.stringify(data));
      
      // Send them to the Dashboard
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid Username or Password');
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-neonBlue/20 rounded-full blur-[100px]"></div>
      
      <div className="bg-glass backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-neon w-full max-w-md z-10">
        <h2 className="text-3xl font-bold text-center mb-6 text-neonBlue">Admin Access</h2>

        {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-400 mb-2 font-mono text-sm">Username</label>
            <input 
              type="text" 
              name="username" 
              onChange={handleChange} 
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-2 font-mono text-sm">Password</label>
            <input 
              type="password" 
              name="password" 
              onChange={handleChange} 
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-neonBlue text-black font-bold py-3 rounded-lg hover:shadow-[0_0_20px_#00f3ff] transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;