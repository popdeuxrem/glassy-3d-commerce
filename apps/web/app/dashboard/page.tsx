import { GlassCard } from '@/packages/ui/components/GlassCard';

export default function DashboardPage() {
  return (
    <main className="p-6">
      <GlassCard title="Overview">
        <p className="text-glass">Welcome to your Admin Dashboard</p>
      </GlassCard>
    </main>
  );
}
