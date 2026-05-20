import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const seeds = [
    { slug: 'carrot-seed', name: 'Carrot Seed', category: 'SEED', buyPrice: 10, sellPrice: 2, growSeconds: 30, harvestCoins: 15 },
    { slug: 'corn-seed', name: 'Corn Seed', category: 'SEED', buyPrice: 25, sellPrice: 5, growSeconds: 60, harvestCoins: 35 },
    { slug: 'pumpkin-seed', name: 'Pumpkin Seed', category: 'SEED', buyPrice: 50, sellPrice: 10, growSeconds: 120, harvestCoins: 80 },
  ];

  for (const s of seeds) {
    const item = await prisma.item.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        name: s.name,
        category: s.category,
        buyPrice: s.buyPrice,
        sellPrice: s.sellPrice,
        isDaily: s.slug === 'carrot-seed',
      },
      update: {},
    });
    await prisma.crop.upsert({
      where: { itemId: item.id },
      create: {
        itemId: item.id,
        name: s.name.replace(' Seed', ''),
        growSeconds: s.growSeconds,
        harvestCoins: s.harvestCoins,
        harvestXp: 5,
      },
      update: {},
    });
    const existing = await prisma.shopListing.findFirst({ where: { itemId: item.id } });
    if (!existing) {
      await prisma.shopListing.create({
        data: { itemId: item.id, price: s.buyPrice, stock: 999 },
      });
    }
  }

  await prisma.worldEvent.upsert({
    where: { id: 'default-harvest-bonus' },
    create: {
      id: 'default-harvest-bonus',
      title: 'Double Harvest Weekend',
      description: 'All crops yield bonus coins!',
      bonusType: 'HARVEST_COINS',
      bonusValue: 1.5,
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      isActive: true,
    },
    update: {},
  });

  console.log('Seed complete');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
