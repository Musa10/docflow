// app/dashboard/page.tsx
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  // Simple placeholder for fetching protected data
  useEffect(() => {
    // You would typically fetch user-specific data here
    console.log('User is on dashboard');
  }, []);

  const handleLogout = () => {
    // In a real app, you'd also call a logout API endpoint to invalidate the token
    document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-teal-200 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold text-blue-800 mb-4">Welcome Back!</h2>
            <p className="text-blue-600">You have successfully logged in with UAE Pass.</p>
          </div>
          
          <div className="bg-indigo-50 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold text-indigo-800 mb-4">Your Services</h2>
            <ul className="text-indigo-600 space-y-2">
              <li>• View Profile</li>
              <li>• Check Documents</li>
              <li>• Update Information</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}