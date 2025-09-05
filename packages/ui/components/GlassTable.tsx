import { ReactNode } from 'react';

export function GlassTable({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="overflow-auto rounded-xl bg-glass border border-glass/20 shadow-neon backdrop-blur-md">
      <table className="min-w-full text-left text-sm text-white">
        <thead>
          <tr className="bg-glass text-glass font-semibold">
            {headers.map((h, i) => (
              <th key={i} className="px-6 py-4">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
