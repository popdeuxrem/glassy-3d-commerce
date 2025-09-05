import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  const product1 = await db.product.upsert({
    where: { slug: 'neon-cyber-glasses' },
    update: {},
    create: {
      slug: 'neon-cyber-glasses',
      title: 'Neon Cyber Glasses',
      description: 'Stylish neon glasses from the cyberfuture.',
      priceFiat: 129.99,
      stock: 12,
      images: ['https://cdn.3d.shop/neon-cyber-glasses.webp'],
      attributes: { color: 'lime', size: 'universal' },
    },
  });

  const product2 = await db.product.upsert({
    where: { slug: 'quantum-shoes' },
    update: {},
    create: {
      slug: 'quantum-shoes',
      title: 'Quantum Shoes',
      description: 'Step through spacetime in luminous style.',
      priceFiat: 199.99,
      stock: 7,
      images: ['https://cdn.3d.shop/quantum-shoes.webp'],
      attributes: { size: '10', material: 'hypermesh' },
    },
  });

  console.log('Seeded products:', product1.title, product2.title);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());