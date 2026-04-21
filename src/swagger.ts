import type { FastifyInstance } from "fastify";
import fp from "fastify-plugin";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import type { SwaggerDefinition } from "swagger-jsdoc";
import swaggerJsdoc from "swagger-jsdoc";

import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";

const swaggerDefinition: SwaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "My Fastify App",
    version: "1.0.0",
    description: "Fastify TypeScript Starter API",
  },
  servers: [
    {
      url: `http://localhost:${process.env.PORT ?? 3000}`,
      description: "Development server",
    },
  ],
};

const options: swaggerJsdoc.Options = {
  swaggerDefinition,
  apis: [
    join(__dirname, "routes", "**", "*.ts").replace(/\\/g, "/"),
    join(__dirname, "routes", "**", "*.js").replace(/\\/g, "/"),
  ],
};

export default fp(async function (fastify: FastifyInstance) {
  const swaggerSpec = swaggerJsdoc(options);

  if (process.env.NODE_ENV !== "production") {
    writeFileSync(
      join(__dirname, "generated", "swagger.json"),
      JSON.stringify(swaggerSpec, null, 2),
    );
  }

  // 1. Register Core Swagger
  await fastify.register(fastifySwagger, {
    openapi: swaggerSpec,
  });

  // Try resolving the static path to find swagger-ui-dist
  let swaggerUiDistPath: string | undefined;
  try {
    swaggerUiDistPath = dirname(require.resolve("swagger-ui-dist/package.json"));
  } catch (e) {
    fastify.log.warn("Swagger UI: Failed to resolve swagger-ui-dist package path.");
  }

  // 2. Register Swagger UI with explicit baseDir if found
  await fastify.register(fastifySwaggerUi, {
    routePrefix: "/documentation",
    uiConfig: {
      docExpansion: "list",
      deepLinking: false,
    },
    staticCSP: false,
    ...(swaggerUiDistPath ? { baseDir: swaggerUiDistPath } : {}),
  });

  // 3. Fallback check route
  fastify.get("/swagger.json", async () => {
    return swaggerSpec;
  });
});
