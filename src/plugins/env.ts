import fp from "fastify-plugin";
import env from "@fastify/env";
import preferences from "../schemas/preferences.json";

export default fp(async (fastify) => {
  await fastify.register(env, {
    confKey: "config",
    schema:  preferences,
    dotenv:  true,
  });
});
