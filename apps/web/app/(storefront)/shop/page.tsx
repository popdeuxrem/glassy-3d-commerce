'use client';
import { useState } from 'react';
import { GlassCard } from '@/packages/ui/components/GlassCard';

const mockProducts = [
  { title: 'Glassy Blade', price: 99, stock: 10 },
  { title: 'Neon Shard', price: 149, stock: 0 },
  { title: 'HyperCrown', price: 249, stock: 4 }
];

export default function ShopPage() {
  const [query, setQuery] = useState('');

  const filtered = mockProducts.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="p-6">
      <GlassCard title="Shop">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full px-4 py-2 mb-4 rounded bg-glass border border-glass/30 text-white"
        />
        <ul>
          {filtered.map((p, i) => (
            <li key={i} className="py-2 text-glass">
              {p.title} — ${p.price} — {p.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </li>
          ))}
        </ul>
      </GlassCard>
    </main>
  );
}
