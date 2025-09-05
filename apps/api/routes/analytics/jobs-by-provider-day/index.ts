import { FastifyInstance } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { subDays } from 'date-fns';

export default async function route(app: FastifyInstance) {
  const db = new PrismaClient();
  const days = 30;
  const since = subDays(new Date(), days);

  const orders = await db.order.findMany({
    where: {
      status: 'CONFIRMED',
      createdAt: { gte: since },
    },
    orderBy: { createdAt: 'asc' },
  });

  const timeline = Array.from({ length: days }, (_, i) => {
    const date = subDays(new Date(), days - i - 1);
    return date.toISOString().split('T')[0];
  });

  const byProvider: Record<string, { x: string; y: number }[]> = {};

  for (const date of timeline) {
    for (const p of ['NOWPAYMENTS', 'XAIGATE', 'WALLET']) {
      byProvider[p] = byProvider[p] || [];
      byProvider[p].push({ x: date, y: 0 });
    }
  }

  for (const order of orders) {
    const date = order.createdAt.toISOString().split('T')[0];
    const found = byProvider[order.provider]?.find((d) => d.x === date);
    if (found) found.y++;
  }

  const result = Object.entries(byProvider).map(([id, data]) => ({ id, data }));
  return { providers: result };
}