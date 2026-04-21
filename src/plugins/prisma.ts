import fp from "fastify-plugin";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Prisma v7 — connection via adapter (url moved out of schema.prisma)
export default fp(async (server) => {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  });

  const prisma = new PrismaClient({ adapter } as any);

  await prisma.$connect();

  // Make prisma available as fastify.prisma everywhere
  server.decorate("prisma", prisma);

  // Disconnect cleanly when app closes (like @PreDestroy)
  server.addHook("onClose", async (instance) => {
    await instance.prisma.$disconnect();
  });
});
