import type { FastifyPluginAsync } from "fastify";

const root: FastifyPluginAsync = async (fastify) => {
  /**
   * @swagger
   * /:
   *   get:
   *     tags: [Health]
   *     summary: Root status check
   *     responses:
   *       200:
   *         description: Service is running
   */
  fastify.get("/", async () => ({ status: true }));

  /**
   * @swagger
   * /health/check:
   *   get:
   *     tags: [Health]
   *     summary: Health check endpoint
   *     responses:
   *       200:
   *         description: Health check response with timestamp
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: boolean
   *                   example: true
   *                 timestamp:
   *                   type: string
   *                   format: date-time
   */
  fastify.get("/health/check", async () => ({
    status: true,
    timestamp: new Date(),
  }));
};

export default root;
