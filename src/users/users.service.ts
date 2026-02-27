import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { AuthService } from '../auth/auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserQueryDto } from './dto/user-query.dto';
import { PaginatedResult } from '../common/interfaces/paginated.interface';
import { ROLES } from '../roles/constants/roles.constants';
import { RolesService } from '../roles/roles.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly authService: AuthService,
    private readonly rolesService: RolesService,
  ) {}

  async create(dto: CreateUserDto) {
    const existing = await this.repository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('User with this email already exists');
    }

    const roleId = dto.roleId ?? (await this.rolesService.findByName(ROLES.USER))?.id;
    if (!roleId) {
      throw new ConflictException('Default role not found');
    }

    const passwordHash = await this.authService.hashPassword(dto.password);

    return this.repository.create({
      email: dto.email,
      passwordHash,
      name: dto.name,
      role: { connect: { id: roleId } },
    });
  }

  async findById(id: string) {
    const user = await this.repository.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll(query: UserQueryDto): Promise<PaginatedResult<unknown>> {
    const { data, total } = await this.repository.findMany(query);
    const { page, limit } = query;
    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
        hasNextPage: page < Math.ceil(total / limit),
        hasPreviousPage: page > 1,
      },
    };
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findById(id);

    if (dto.email) {
      const existing = await this.repository.findByEmail(dto.email);
      if (existing && existing.id !== id) {
        throw new ConflictException('Email already in use');
      }
    }

    const updateData: Record<string, unknown> = {
      ...(dto.name !== undefined && { name: dto.name }),
      ...(dto.email !== undefined && { email: dto.email }),
      ...(dto.roleId !== undefined && { roleId: dto.roleId }),
    };

    if (dto.password) {
      updateData.passwordHash = await this.authService.hashPassword(dto.password);
    }

    return this.repository.update(id, updateData);
  }

  async delete(id: string) {
    await this.findById(id);
    return this.repository.delete(id);
  }
}
