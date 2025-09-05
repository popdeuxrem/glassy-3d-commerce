import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import prisma from '@/lib/prisma';

export default async function routes(fastify: FastifyInstance) {
  fastify.get('/', async (req, reply) => {
    const products = await prisma.product.findMany({ where: { active: true } });
    return { products };
  });
}
