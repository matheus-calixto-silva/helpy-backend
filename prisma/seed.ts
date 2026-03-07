import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const passwordHash = await hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@helpy.com' },
    update: {},
    create: {
      firstname: 'Admin',
      lastname: 'Helpy',
      username: 'admin',
      passwordHash,
      email: 'admin@helpy.com',
      phone: '11999999999',
      role: Role.ADMIN,
    },
  });

  console.log(`Admin criado: ${admin.email} (senha: admin123)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
