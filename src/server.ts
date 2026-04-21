// Require library to exit fastify process, gracefully (if possible)
import closeWithGrace from "close-with-grace";
import * as dotenv from "dotenv";
// Require the framework
import Fastify from "fastify";

import initSwagger from "./swagger";

import app from "./app";

// Read the .env file.
dotenv.config();

const isProduction = process.env.NODE_ENV === "production";
// Instantiate Fastify with some config
const server = Fastify({
  logger: !isProduction,
});

async function start() {
  // Register Swagger BEFORE application to ensure it's available
  await server.register(initSwagger);

  // Register your application as a normal plugin.
  await server.register(app);

  // Delay is the number of milliseconds for the graceful close to finish
  const closeListeners = closeWithGrace({ delay: 500 }, async (opts: any) => {
    if (opts.err) {
      server.log.error(opts.err);
    }

    await server.close();
  });

  server.addHook("onClose", (_instance, done) => {
    closeListeners.uninstall();
    done();
  });

  // Start listening.
  const port = Number(process.env.PORT ?? 3000);
  await server.listen({
    port,
    host: process.env.SERVER_HOSTNAME ?? "0.0.0.0",
  });

  await server.ready();
  
  server.log.info(
    "All routes loaded! Check your console for the route details.",
  );

  console.log(server.printRoutes());

  server.log.info(
    `Server listening on port ${port}`,
  );
}

start().catch((err) => {
  server.log.error(err);
  process.exit(1);
});

export { server as app };
