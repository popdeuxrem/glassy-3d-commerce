import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import crypto from 'crypto';
import prisma from '@/lib/prisma';
import { queueWebhookEvent } from '@/lib/queue';

const PROVIDER_SECRETS = {
  NOWPAYMENTS: process.env.NP_API_KEY,
  XAIGATE: process.env.XAIGATE_API_KEY,
};

function verifyHmacSignature(provider: string, body: string, receivedSig: string) {
  const secret = PROVIDER_SECRETS[provider];
  if (!secret) return false;
  const computedSig = crypto.createHmac('sha256', secret).update(body).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(receivedSig), Buffer.from(computedSig));
}

export default async function routes(fastify: FastifyInstance) {
  fastify.post('/webhook', async (req, reply) => {
    const provider = req.headers['x-provider'] as string || 'NOWPAYMENTS';
    const signature = req.headers['x-signature'] as string;

    const raw = req.rawBody?.toString() || '';
    if (!verifyHmacSignature(provider, raw, signature)) {
      return reply.status(401).send({ error: 'Invalid signature' });
    }

    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      return reply.status(400).send({ error: 'Invalid JSON body' });
    }

    const eventId = payload.id || payload.event_id;
    const invoiceId = payload.order_id || payload.invoice_id;

    // Idempotency check
    const exists = await prisma.webhookEvent.findUnique({ where: { id: eventId } });
    if (exists) return reply.status(200).send({ received: true });

    await prisma.webhookEvent.create({
      data: {
        id: eventId,
        eventType: payload.status || 'UNKNOWN',
        payload,
        attempts: 0,
        status: 'PENDING',
        endpointId: 'internal', // fallback if not routed via WebhookEndpoint
      },
    });

    // Mark order if needed
    if (invoiceId) {
      await prisma.order.updateMany({
        where: { invoiceId },
        data: { status: payload.status?.toUpperCase() || 'UNKNOWN' },
      });
    }

    await queueWebhookEvent(eventId); // enqueue for processing
    return reply.status(200).send({ received: true });
  });
}