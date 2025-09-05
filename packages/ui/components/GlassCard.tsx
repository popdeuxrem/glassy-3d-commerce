import { ReactNode } from 'react';

export function GlassCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="bg-glass border border-glass/20 rounded-xl p-6 backdrop-blur-md text-white shadow-neon">
      <h2 className="text-xl font-bold mb-4 neon-text">{title}</h2>
      {children}
    </div>
  );
}
