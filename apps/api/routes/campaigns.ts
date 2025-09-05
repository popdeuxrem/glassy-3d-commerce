import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { queues } from '../queues';

export async function campaignRoutes(app: FastifyInstance) {
  app.post('/api/campaigns/launch', {
    preHandler: [app.auth, app.csrfProtection],
    schema: { body: z.object({ title: z.string(), audience: z.array(z.string()) }) }
  }, async (req, reply) => {
    const job = await queues.campaigns.add('send', req.body);
    return reply.send({ status: 'enqueued', jobId: job.id });
  });
}
