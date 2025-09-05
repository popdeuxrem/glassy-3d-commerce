export function GlassStat({
  icon,
  label,
  value,
  delta
}: {
  icon: JSX.Element;
  label: string;
  value: string;
  delta?: string;
}) {
  return (
    <div className="p-4 bg-glass rounded-lg shadow-neon text-white">
      <div className="flex items-center gap-4">
        <div className="text-2xl">{icon}</div>
        <div>
          <p className="text-sm uppercase opacity-70">{label}</p>
          <p className="text-xl font-bold">{value}</p>
          {delta && <p className="text-xs text-glass">{delta}</p>}
        </div>
      </div>
    </div>
  );
}
