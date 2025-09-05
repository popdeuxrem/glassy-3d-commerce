import { FastifyInstance } from 'fastify';
import { queues } from '../queues';

export async function webhookRoutes(app: FastifyInstance) {
  app.post('/api/webhooks/retry/:id', {
    preHandler: [app.auth]
  }, async (req, reply) => {
    const job = await queues.webhooks.add('retry', { webhookId: req.params.id });
    return reply.send({ status: 'queued', jobId: job.id });
  });
}
