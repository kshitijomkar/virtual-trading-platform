'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Spinner from '@/components/Spinner'; // Import the spinner
import Link from 'next/link';

export default function LoginPage() {
  const [formState, setFormState] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setError('');
    try {
      await login(formState.email, formState.password);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      {/* Added transparency and blur effects */}
      <div className="w-full max-w-md p-6 sm:p-8 space-y-6 bg-surface/80 backdrop-blur-lg rounded-2xl shadow-lg border border-border/30">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-text-primary">Welcome Back</h1>
        
        {error && <p className="text-sm text-center text-loss">{error}</p>}

        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-4">
          <Input name="email" type="email" placeholder="Email" value={formState.email} onChange={handleChange} />
          <Input name="password" type="password" placeholder="Password" value={formState.password} onChange={handleChange} />
          <Button onClick={() => {}} type="submit" disabled={isLoading}>
            <div className="flex items-center justify-center gap-2">
              {isLoading && <Spinner />}
              {isLoading ? 'Logging In...' : 'Log In'}
            </div>
          </Button>
        </form>
        
        <p className="text-sm text-center text-text-secondary">
          Don't have an account?{' '}
          <Link href="/register" className="font-medium text-accent hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}