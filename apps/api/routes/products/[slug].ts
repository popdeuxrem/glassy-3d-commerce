import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import prisma from '@/lib/prisma';

export default async function routes(fastify: FastifyInstance) {
  fastify.get('/:slug', async (req, reply) => {
    const params = z.object({ slug: z.string() }).parse(req.params);
    const product = await prisma.product.findUnique({ where: { slug: params.slug } });
    if (!product) return reply.status(404).send({ error: 'Product not found' });
    return { product };
  });
}
