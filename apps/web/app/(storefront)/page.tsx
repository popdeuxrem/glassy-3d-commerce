import dynamic from 'next/dynamic';
import { GlassCard } from '@/packages/ui/components/GlassCard';

const HeroScene = dynamic(() => import('@/components/HeroScene'), { ssr: false });

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroScene />
      <section className="p-10">
        <GlassCard title="Featured Products">
          <p className="text-glass">Experience immersive 3D shopping.</p>
        </GlassCard>
      </section>
    </div>
  );
}
