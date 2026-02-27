import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

export async function createTestUser(prisma: PrismaClient, overrides = {}) {
  const role = await prisma.role.upsert({
    where: { name: 'user' },
    create: { name: 'user' },
    update: {},
  });

  const passwordHash = await bcrypt.hash('password123', 12);

  return prisma.user.create({
    data: {
      email: `test-${Date.now()}@example.com`,
      passwordHash,
      name: 'Test User',
      roleId: role.id,
      ...overrides,
    },
    include: { role: true },
  });
}
