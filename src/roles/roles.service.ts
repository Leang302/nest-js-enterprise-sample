import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { ROLES } from './constants/roles.constants';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async findByName(name: string) {
    return this.prisma.role.findUnique({ where: { name } });
  }

  async findOrCreateDefaultRoles() {
    const defaultRoles = [ROLES.ADMIN, ROLES.USER, ROLES.MODERATOR];
    for (const name of defaultRoles) {
      await this.prisma.role.upsert({
        where: { name },
        create: { name },
        update: {},
      });
    }
  }
}
