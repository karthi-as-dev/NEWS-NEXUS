
import React, { useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';
import { Loader2, AlertCircle } from 'lucide-react';

interface SignupViewProps {
  onSignupSuccess: (user: User) => void;
  onNavigateLogin: () => void;
}

export const SignupView: React.FC<SignupViewProps> = ({ onSignupSuccess, onNavigateLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await authService.signup(name, email, password);
      onSignupSuccess(user);
    } catch (err: any) {
      setError(err.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-nexus-light-bg dark:bg-nexus-navy flex flex-col items-center justify-center p-6 relative transition-colors duration-300">
      <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-purple/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-nexus-orange/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="w-full max-w-md bg-white dark:bg-nexus-surface p-8 rounded-3xl shadow-2xl border border-black/5 dark:border-white/5 relative z-10 animate-in fade-in zoom-in-95 duration-300">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-nexus-light-text dark:text-white mb-2">
             Create Account
          </h1>
          <p className="text-nexus-light-muted dark:text-nexus-muted">
            Join Nexus to curate your personalized news feed.
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl flex items-center gap-2 text-sm">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-nexus-light-text dark:text-white mb-2">Full Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-nexus-light-bg dark:bg-nexus-navy/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-nexus-light-text dark:text-white focus:outline-none focus:ring-2 focus:ring-nexus-green transition-all"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-nexus-light-text dark:text-white mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-nexus-light-bg dark:bg-nexus-navy/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-nexus-light-text dark:text-white focus:outline-none focus:ring-2 focus:ring-nexus-green transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-nexus-light-text dark:text-white mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-nexus-light-bg dark:bg-nexus-navy/50 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-nexus-light-text dark:text-white focus:outline-none focus:ring-2 focus:ring-nexus-green transition-all"
              placeholder="Create a password"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-nexus-blue hover:bg-nexus-blue/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-nexus-blue/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : "Sign Up"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-nexus-light-muted dark:text-nexus-muted text-sm">
            Already have an account?{' '}
            <button 
              onClick={onNavigateLogin}
              className="text-nexus-green font-bold hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
