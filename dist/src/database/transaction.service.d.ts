import { PrismaService } from './prisma.service';
export declare class TransactionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute<T>(fn: (tx: Omit<PrismaService, '$connect' | '$disconnect' | '$on' | '$transaction' | '$use'>) => Promise<T>): Promise<T>;
}
