import { GlassTable } from '@/packages/ui/components/GlassTable';
import { GlassBadge } from '@/packages/ui/components/GlassBadge';

const orders = [
  { id: 'ORD001', amount: '$120', status: 'PENDING' },
  { id: 'ORD002', amount: '$340', status: 'CONFIRMED' },
  { id: 'ORD003', amount: '$80', status: 'FAILED' }
];

export default function OrdersPage() {
  return (
    <main className="p-6">
      <GlassTable headers={['Order ID', 'Amount', 'Status']}>
        {orders.map((o, i) => (
          <tr key={i} className="border-t border-white/10">
            <td className="px-6 py-4">{o.id}</td>
            <td className="px-6 py-4">{o.amount}</td>
            <td className="px-6 py-4">
              <GlassBadge label={o.status} status={o.status} />
            </td>
          </tr>
        ))}
      </GlassTable>
    </main>
  );
}
