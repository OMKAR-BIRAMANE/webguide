import React, { useState } from 'react';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

interface AuthPageProps {
  setError: (error: string) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ setError }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err: unknown) {
      const error = err as { code?: string; message: string };
      const errorMessage =
        error.code === 'auth/wrong-password'
          ? 'Incorrect password. Please try again.'
          : error.code === 'auth/user-not-found'
          ? 'No account found with this email.'
          : error.code === 'auth/email-already-in-use'
          ? 'This email is already registered.'
          : 'Authentication failed. Please try again.';
      setError(errorMessage);
      console.error("Auth error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 sm:mt-10 bg-[var(--card-bg)] p-6 sm:p-8 rounded-lg shadow-lg border border-[var(--card-border)] w-full">
      <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--foreground)] mb-6 text-center">
        {isLogin ? 'Sign In' : 'Sign Up'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[var(--text-muted)] mb-2 text-sm sm:text-base" htmlFor="email">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-[var(--background)] border border-[var(--card-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-sm sm:text-base text-[var(--foreground)]"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-[var(--text-muted)] mb-2 text-sm sm:text-base" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-[var(--background)] border border-[var(--card-border)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-sm sm:text-base text-[var(--foreground)]"
            placeholder="••••••••"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium py-3 px-4 rounded-md transition-colors duration-300 disabled:bg-[var(--card-border)] disabled:cursor-not-allowed text-sm sm:text-base"
        >
          {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
      <p className="text-center mt-6 text-[var(--text-muted)] text-sm sm:text-base">
        {isLogin ? "Don't have an account?" : 'Already have an account?'}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-[var(--accent)] hover:text-[var(--accent-hover)] font-medium ml-1"
        >
          {isLogin ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
    </div>
  );
};

export default AuthPage;
