import fp from "fastify-plugin";
import { diContainer, fastifyAwilixPlugin } from "@fastify/awilix";
import { asClass, asFunction, InjectionMode, Lifetime } from "awilix";
import type { FastifyPluginAsync } from "fastify";
import ProductService from "../service/product-service";

const dependencyInjectionPlugin: FastifyPluginAsync = fp(async (server) => {
  const mode = {
    injectionMode: InjectionMode.CLASSIC,
    lifetime:      Lifetime.SINGLETON,
  };

  // Register the Awilix plugin on server (like Spring ApplicationContext)
  await server.register(fastifyAwilixPlugin, {
    disposeOnClose:    true,
    disposeOnResponse: true,
  });

  // Register services into the DI container (like @Bean definitions)
  diContainer.register({
    fastify:        asFunction(() => server,        mode),
    prisma:         asFunction(() => server.prisma, mode),
    productService: asClass(ProductService,         mode),
  });
});

export default fp(async (fastify) => {
  await fastify.register(dependencyInjectionPlugin);
});
