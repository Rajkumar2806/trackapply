'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    fetch('/api/auth/session')
      .then(res => res.json())
      .then(data => {
        setIsAuthenticated(!!data.user);
      });
  }, []);

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">TrackApply</h1>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="text-gray-700 hover:text-gray-900">
                  Dashboard
                </Link>
                <Link href="/applications" className="text-gray-700 hover:text-gray-900">
                  Applications
                </Link>
                <Link href="/resumes" className="text-gray-700 hover:text-gray-900">
                  Resumes
                </Link>
                <button
                  onClick={() => {
                    fetch('/api/auth/signout', { method: 'POST' }).then(() => {
                      window.location.href = '/';
                    });
                  }}
                  className="text-gray-700 hover:text-gray-900"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </nav>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to TrackApply</h2>
            <p className="text-gray-600 mb-8">Track your job applications with confidence.</p>
            <Link
              href="/applications/new"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Add New Application
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">TrackApply</h1>
          <p className="text-xl text-gray-600 mb-2">
            Never lose track of where you applied, what you sent, or when to follow up.
          </p>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Get Started</h2>
          <div className="space-y-4">
            <Link
              href="/auth/signin"
              className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="block w-full bg-gray-200 text-gray-900 text-center py-3 rounded-lg hover:bg-gray-300"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">Resume Version Locking</h3>
            <p className="text-gray-600">
              Proof of which resume you used for each application. Immutable snapshots prevent confusion.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📸</div>
            <h3 className="text-xl font-semibold mb-2">Job Description Snapshots</h3>
            <p className="text-gray-600">
              Capture job descriptions at the time of application. Never lose track of requirements.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-semibold mb-2">Follow-Up Management</h3>
            <p className="text-gray-600">
              Automatic follow-up reminders. Never miss an opportunity to reconnect.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
