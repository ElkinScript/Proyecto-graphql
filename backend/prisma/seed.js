const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();
  await prisma.user.createMany({
    data: [
      { name: 'Elkin', email: 'elkin@example.com', age: 23 },
      { name: 'Ana', email: 'ana@example.com', age: 30 }
    ],
  });
  console.log('Seed completed');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
