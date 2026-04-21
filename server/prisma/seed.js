import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('Demo1234!', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      full_name: 'Demo User',
      email: 'demo@example.com',
      password_hash: hash,
      date_of_birth: new Date('1990-01-01'),
    },
  });
  console.log('Seeded user:', user.id);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
