import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import prisma from '@/lib/prisma';
import { fetchLiveRate } from '@/lib/fx';
import { generateInvoice } from '@/lib/payments';
import { createIdempotencyKey } from '@/lib/idempotency';

export default async function routes(fastify: FastifyInstance) {
  fastify.post('/initiate', async (req, reply) => {
    const body = z.object({
      productId: z.string(),
      qty: z.number().min(1),
      provider: z.enum(['NOWPAYMENTS', 'XAIGATE', 'WALLET']),
      walletTo: z.string().optional()
    }).parse(req.body);

    const product = await prisma.product.findUnique({ where: { id: body.productId } });
    if (!product || !product.active) return reply.status(404).send({ error: 'Product not found' });

    const rate = await fetchLiveRate('USD', 'USDC');
    const amountFiat = product.priceFiat.toNumber() * body.qty;
    const amountUSDC = amountFiat / rate;

    const invoiceId = await generateInvoice({ ...body, amountFiat, amountUSDC });
    const idempotencyKey = createIdempotencyKey(req, body);

    const order = await prisma.order.create({
      data: {
        productId: body.productId,
        qty: body.qty,
        rateUSDC: rate,
        amountFiat,
        amountUSDC,
        status: 'PENDING',
        provider: body.provider,
        invoiceId,
        walletTo: body.walletTo,
        meta: { idempotencyKey },
      },
    });

    return { payUrl: invoiceId, amountFiat, amountUSDC };
  });
}
