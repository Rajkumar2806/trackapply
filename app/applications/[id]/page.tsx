'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

interface Application {
  id: number;
  company: string;
  role: string;
  status: string;
  source?: string;
  job_url?: string;
  job_description?: string;
  notes?: string;
  application_date: string;
  resume_filename?: string;
  history?: Array<{ old_status: string | null; new_status: string; changed_at: string }>;
  followUps?: Array<{ id: number; scheduled_date: string; completed_at: string | null; notes?: string }>;
}

export default function ApplicationDetail() {
  const router = useRouter();
  const params = useParams();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchApplication();
    }
  }, [params.id]);

  const fetchApplication = async () => {
    try {
      const res = await fetch(`/api/applications/${params.id}`);
      if (res.status === 401) {
        router.push('/auth/signin');
        return;
      }
      if (res.status === 404) {
        router.push('/applications');
        return;
      }
      const data = await res.json();
      setApplication(data.application);
      setStatus(data.application.status);
      setNotes(data.application.notes || '');
    } catch (error) {
      console.error('Error fetching application:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/applications/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, notes }),
      });

      if (res.ok) {
        fetchApplication();
        alert('Application updated successfully');
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to update application');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  const handleCompleteFollowUp = async (followUpId: number) => {
    try {
      const res = await fetch(`/api/followups/${followUpId}/complete`, {
        method: 'POST',
      });

      if (res.ok) {
        fetchApplication();
      }
    } catch (error) {
      console.error('Error completing follow-up:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Application not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-xl font-bold text-gray-900">
                TrackApply
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/applications" className="text-gray-700 hover:text-gray-900">
                Applications
              </Link>
              <Link href="/resumes" className="text-gray-700 hover:text-gray-900">
                Resumes
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/applications" className="text-blue-600 hover:text-blue-700">
            ← Back to Applications
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{application.company}</h1>
              <h2 className="text-xl text-gray-600">{application.role}</h2>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
              {application.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <div className="text-sm text-gray-500">Application Date</div>
              <div className="font-medium">
                {new Date(application.application_date).toLocaleDateString()}
              </div>
            </div>
            {application.source && (
              <div>
                <div className="text-sm text-gray-500">Source</div>
                <div className="font-medium">{application.source}</div>
              </div>
            )}
            {application.resume_filename && (
              <div>
                <div className="text-sm text-gray-500">Resume Used</div>
                <div className="font-medium">{application.resume_filename}</div>
                <div className="text-xs text-gray-400 mt-1">(Locked snapshot)</div>
              </div>
            )}
            {application.job_url && (
              <div>
                <div className="text-sm text-gray-500">Job URL</div>
                <a
                  href={application.job_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700"
                >
                  View Original Posting
                </a>
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Update Status</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Applied">Applied</option>
                  <option value="Phone Screen">Phone Screen</option>
                  <option value="Interview">Interview</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Offer">Offer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Add notes, interview feedback, etc."
                />
              </div>
              <button
                onClick={handleStatusUpdate}
                disabled={updating}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {updating ? 'Updating...' : 'Update'}
              </button>
            </div>
          </div>
        </div>

        {application.job_description && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Job Description (Snapshot)</h3>
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded">
                {application.job_description}
              </pre>
            </div>
          </div>
        )}

        {application.followUps && application.followUps.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Follow-ups</h3>
            <div className="space-y-3">
              {application.followUps.map((followUp, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-3 bg-gray-50 rounded"
                >
                  <div>
                    <div className="font-medium">
                      {new Date(followUp.scheduled_date).toLocaleDateString()}
                    </div>
                    {followUp.notes && (
                      <div className="text-sm text-gray-600">{followUp.notes}</div>
                    )}
                  </div>
                  {!followUp.completed_at ? (
                    <button
                      onClick={() => handleCompleteFollowUp(followUp.id)}
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                    >
                      Mark Complete
                    </button>
                  ) : (
                    <span className="text-sm text-gray-500">
                      Completed {new Date(followUp.completed_at).toLocaleDateString()}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {application.history && application.history.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Status History</h3>
            <div className="space-y-2">
              {application.history.map((entry, idx) => (
                <div key={idx} className="text-sm text-gray-600">
                  <span className="font-medium">{entry.new_status}</span>
                  {entry.old_status && (
                    <span> (from {entry.old_status})</span>
                  )}
                  {' - '}
                  <span className="text-gray-500">
                    {new Date(entry.changed_at).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
