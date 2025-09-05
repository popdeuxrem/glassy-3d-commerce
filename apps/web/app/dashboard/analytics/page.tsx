import { GlassStat } from '@/packages/ui/components/GlassStat';

export default function AnalyticsPage() {
  return (
    <main className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <GlassStat icon={<span>📈</span>} label="Revenue" value="$12,420" delta="+9.8%" />
      <GlassStat icon={<span>🛒</span>} label="Orders" value="327" delta="+5.3%" />
      <GlassStat icon={<span>👤</span>} label="Customers" value="214" delta="+3.2%" />
    </main>
  );
}
