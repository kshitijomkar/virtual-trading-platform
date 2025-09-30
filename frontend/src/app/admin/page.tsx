'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import PageWrapper from '@/components/PageWrapper';
import Link from 'next/link';
import Spinner from '@/components/Spinner';

interface UserProfile {
  id: string;
  email: string;
  balance: number;
  portfolio: { symbol: string; quantity: number }[];
}

export default function AdminPage() {
  const { isLoggedIn, role } = useAuth();
  const router = useRouter();
  
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [loadingUserId, setLoadingUserId] = useState<string | null>(null); // State to track which button is loading

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch user data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn === null) return;
    if (!isLoggedIn || role !== 'ADMIN') {
      router.push('/dashboard');
      return;
    }
    fetchUsers();
  }, [isLoggedIn, role, router]);

  // Function to handle the reset button click
  const handleResetBalance = async (userId: string) => {
    setLoadingUserId(userId); // Show spinner for this specific user
    try {
      await api.post(`/admin/users/${userId}/reset-balance`);
      await fetchUsers(); // Re-fetch the user list to show the updated balance
    } catch (err) {
      alert('Failed to reset balance.'); // Simple error alert
    } finally {
      setLoadingUserId(null); // Hide spinner
    }
  };

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><p>Verifying access and loading users...</p></div>;
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <header className="bg-surface/80 backdrop-blur-lg border-b border-border/30 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold text-accent">Admin Panel</h1>
          <Link href="/dashboard" className="font-semibold text-text-secondary hover:text-accent">
            &larr; Back to Dashboard
          </Link>
        </div>
      </header>
      {/* <PageWrapper> */}
        <main className="container mx-auto p-4 sm:p-6 md:p-8">
          <div className="bg-surface/80 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-border/30">
            <h2 className="text-2xl font-bold mb-4">User Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-border">
                  <tr>
                    <th className="p-3">Email</th>
                    <th className="p-3">Balance</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} className="border-b border-border/30">
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">${user.balance.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleResetBalance(user.id)}
                          disabled={loadingUserId === user.id}
                          className="flex items-center justify-center gap-2 text-sm bg-accent/20 text-accent font-semibold px-3 py-1 rounded-md hover:bg-accent/40 disabled:opacity-50"
                        >
                          {loadingUserId === user.id && <Spinner />}
                          Reset Balance
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      {/* </PageWrapper> */}
    </div>
  );
}