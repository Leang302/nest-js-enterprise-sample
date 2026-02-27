import { PrismaService } from '../database/prisma.service';
import { User, Prisma } from '@prisma/client';
import { UserQueryDto } from './dto/user-query.dto';
export declare class UsersRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.UserCreateInput): Promise<User>;
    findById(id: string): Promise<({
        role: {
            id: string;
            name: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        passwordHash: string;
        roleId: string;
    }) | null>;
    findByEmail(email: string): Promise<({
        role: {
            id: string;
            name: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        passwordHash: string;
        roleId: string;
    }) | null>;
    findMany(query: UserQueryDto): Promise<{
        data: ({
            role: {
                id: string;
                name: string;
                description: string | null;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            id: string;
            name: string | null;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            passwordHash: string;
            roleId: string;
        })[];
        total: number;
    }>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<{
        role: {
            id: string;
            name: string;
            description: string | null;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        passwordHash: string;
        roleId: string;
    }>;
    delete(id: string): Promise<{
        id: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        passwordHash: string;
        roleId: string;
    }>;
}
