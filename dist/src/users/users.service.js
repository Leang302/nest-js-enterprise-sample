"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const users_repository_1 = require("./users.repository");
const auth_service_1 = require("../auth/auth.service");
const roles_constants_1 = require("../roles/constants/roles.constants");
const roles_service_1 = require("../roles/roles.service");
let UsersService = class UsersService {
    constructor(repository, authService, rolesService) {
        this.repository = repository;
        this.authService = authService;
        this.rolesService = rolesService;
    }
    async create(dto) {
        const existing = await this.repository.findByEmail(dto.email);
        if (existing) {
            throw new common_1.ConflictException('User with this email already exists');
        }
        const roleId = dto.roleId ?? (await this.rolesService.findByName(roles_constants_1.ROLES.USER))?.id;
        if (!roleId) {
            throw new common_1.ConflictException('Default role not found');
        }
        const passwordHash = await this.authService.hashPassword(dto.password);
        return this.repository.create({
            email: dto.email,
            passwordHash,
            name: dto.name,
            role: { connect: { id: roleId } },
        });
    }
    async findById(id) {
        const user = await this.repository.findById(id);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    async findAll(query) {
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
    async update(id, dto) {
        await this.findById(id);
        if (dto.email) {
            const existing = await this.repository.findByEmail(dto.email);
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException('Email already in use');
            }
        }
        const updateData = {
            ...(dto.name !== undefined && { name: dto.name }),
            ...(dto.email !== undefined && { email: dto.email }),
            ...(dto.roleId !== undefined && { roleId: dto.roleId }),
        };
        if (dto.password) {
            updateData.passwordHash = await this.authService.hashPassword(dto.password);
        }
        return this.repository.update(id, updateData);
    }
    async delete(id) {
        await this.findById(id);
        return this.repository.delete(id);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository,
        auth_service_1.AuthService,
        roles_service_1.RolesService])
], UsersService);
//# sourceMappingURL=users.service.js.map