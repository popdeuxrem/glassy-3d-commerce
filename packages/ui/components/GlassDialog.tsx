'use client';
import { ReactNode, useState } from 'react';

export function GlassDialog({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>{trigger}</button>
      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-glass p-6 rounded-lg shadow-neon w-full max-w-md relative">
            <button onClick={() => setOpen(false)} className="absolute top-2 right-2 text-white">✕</button>
            {children}
          </div>
        </div>
      )}
    </>
  );
}
