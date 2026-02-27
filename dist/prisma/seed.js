"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const roles = ['admin', 'user', 'moderator'];
    for (const name of roles) {
        await prisma.role.upsert({
            where: { name },
            create: { name },
            update: {},
        });
    }
    console.log('Seeded roles:', roles);
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map