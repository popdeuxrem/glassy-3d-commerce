'use client';
import { useState } from 'react';
import { GlassCard } from '@/packages/ui/components/GlassCard';

const mockJobs = [
  { id: 'job-1', type: 'campaign', status: 'COMPLETED', attempts: 1 },
  { id: 'job-2', type: 'webhook', status: 'FAILED', attempts: 3 }
];

export default function QueueDashboard() {
  const [jobs] = useState(mockJobs);

  return (
    <main className="p-6">
      <GlassCard title="Queue Dashboard">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-2">Job ID</th>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Attempts</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job, i) => (
              <tr key={i} className="border-b border-white/5">
                <td className="px-4 py-2">{job.id}</td>
                <td className="px-4 py-2">{job.type}</td>
                <td className="px-4 py-2">{job.status}</td>
                <td className="px-4 py-2">{job.attempts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </main>
  );
}
