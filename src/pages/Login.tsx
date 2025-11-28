import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
import { playSound } from '../utils/sound';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('success');
    login(email);
    navigate('/alphabet');
  };

  return (
    <div className="flex justify-center items-center min-h-[70vh]">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border-b-8 border-indigo-200"
      >
        <h2 className="text-3xl font-black text-indigo-600 mb-6 text-center">Welcome Back! 👋</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-bold mb-2 ml-1">Email Address</label>
            <input
              type="email"
              required
              className="w-full px-5 py-3 rounded-xl border-2 border-indigo-100 focus:border-indigo-400 focus:outline-none bg-indigo-50 text-lg transition-colors"
              placeholder="kid@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-bold mb-2 ml-1">Password</label>
            <input
              type="password"
              required
              className="w-full px-5 py-3 rounded-xl border-2 border-indigo-100 focus:border-indigo-400 focus:outline-none bg-indigo-50 text-lg transition-colors"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" size="lg" className="w-full">
            Let's Go!
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-indigo-600 font-bold hover:underline" onClick={() => playSound('pop')}>
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
