import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, ConflictException } from '@nestjs/common';
import { UsersService } from '../../../src/users/users.service';
import { UsersRepository } from '../../../src/users/users.repository';
import { AuthService } from '../../../src/auth/auth.service';
import { RolesService } from '../../../src/roles/roles.service';

describe('UsersService', () => {
  let service: UsersService;
  let repository: jest.Mocked<UsersRepository>;
  let authService: jest.Mocked<AuthService>;
  let rolesService: jest.Mocked<RolesService>;

  beforeEach(async () => {
    const mockRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findByEmail: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const mockAuthService = {
      hashPassword: jest.fn().mockResolvedValue('hashed'),
    };

    const mockRolesService = {
      findByName: jest.fn().mockResolvedValue({ id: 'role-id' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: UsersRepository, useValue: mockRepository },
        { provide: AuthService, useValue: mockAuthService },
        { provide: RolesService, useValue: mockRolesService },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get(UsersRepository);
    authService = module.get(AuthService);
    rolesService = module.get(RolesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findById', () => {
    it('should return user when found', async () => {
      const user = {
        id: '1',
        email: 'a@b.com',
        name: 'Test',
        role: { id: 'r1', name: 'user', createdAt: new Date(), updatedAt: new Date(), description: null },
      };
      repository.findById.mockResolvedValue(user as never);

      const result = await service.findById('1');
      expect(result).toEqual(user);
      expect(repository.findById).toHaveBeenCalledWith('1');
    });

    it('should throw NotFoundException when not found', async () => {
      repository.findById.mockResolvedValue(null);

      await expect(service.findById('1')).rejects.toThrow(NotFoundException);
    });
  });
});
