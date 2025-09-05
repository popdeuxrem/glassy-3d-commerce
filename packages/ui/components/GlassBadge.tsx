export function GlassBadge({ label, status }: { label: string; status: string }) {
  const color = {
    PENDING: 'bg-yellow-400/20 text-yellow-300',
    CONFIRMED: 'bg-green-400/20 text-green-300',
    FAILED: 'bg-red-400/20 text-red-300',
    EXPIRED: 'bg-gray-500/20 text-gray-300'
  }[status] || 'bg-white/10 text-white';

  return (
    <span className={\`px-3 py-1 rounded-full text-xs font-medium \${color}\`}>
      {label}
    </span>
  );
}
