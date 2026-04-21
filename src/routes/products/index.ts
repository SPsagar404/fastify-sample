import type { FastifyPluginAsync } from "fastify";
import ProductBody       from "../../schemas/product_body.json";
import ProductUpdateBody from "../../schemas/product_update_body.json";
import { httpResponse, httpResponseCode } from "../../utils/helpers/httpResponse-helper";

const products: FastifyPluginAsync = async (fastify) => {

  // Refer https://swagger.io/docs/specification/describing-request-body/
  /**
   * @swagger
   * tags:
   *   name: Products
   *   description: Product management APIs
   */

  /**
   * @swagger
   * /products/:
   *   post:
   *     tags: [Products]
   *     summary: Create a new product
   *     requestBody:
   *        description: Product data to create
   *        required: true
   *        content:
   *           application/json:
   *            schema:
   *             type: object
   *             properties:
   *              name:
   *               type: string
   *               minLength: 1
   *              description:
   *               type: string
   *              price:
   *               type: number
   *               minimum: 0
   *              stock:
   *               type: integer
   *               minimum: 0
   *             required:
   *             - name
   *             - price
   *     responses:
   *       201:
   *         description: Product created successfully
   */
  fastify.post(
    "/",
    { schema: { body: ProductBody } },
    async (request, reply) => {
      const { productService } = fastify.diContainer.cradle;
      const body = request.body as any;

      const product = await productService.create(body);

      return reply
        .code(201)
        .send(httpResponse(201, httpResponseCode.CREATE_RECORD_SUCCESS, product));
    },
  );

  /**
   * @swagger
   * /products/:
   *   get:
   *     tags: [Products]
   *     summary: List all products with pagination
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         required: false
   *         example: 1
   *         description: Page number
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         required: false
   *         example: 10
   *         description: Items per page
   *     responses:
   *       200:
   *         description: RETRIEVE_RECORD_LIST
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: number
   *                   example: 200
   *                 code:
   *                   type: string
   *                   example: "RETRIEVE_RECORD_LIST"
   *                 data:
   *                   type: array
   *                   items:
   *                     type: object
   */
  fastify.get("/", async (request, reply) => {
    const { productService } = fastify.diContainer.cradle;
    const { page = 1, limit = 10 } = request.query as any;

    const result = await productService.findAll(Number(page), Number(limit));

    return reply.send(
      httpResponse(200, httpResponseCode.RETRIEVE_RECORD_LIST, result),
    );
  });

  /**
   * @swagger
   * /products/{id}:
   *   get:
   *     tags: [Products]
   *     summary: Get a product by ID
   *     parameters:
   *       - in: path
   *         name: id
   *         schema:
   *           type: integer
   *         required: true
   *         description: Product ID
   *     responses:
   *       200:
   *         description: RETRIEVE_RECORD
   */
  fastify.get("/:id", async (request, reply) => {
    const { productService } = fastify.diContainer.cradle;
    const { id } = request.params as any;

    const product = await productService.findOne(Number(id));

    return reply.send(
      httpResponse(200, httpResponseCode.RETRIEVE_RECORD, product),
    );
  });

  /**
   * @swagger
   * /products/{id}:
   *   put:
   *     tags: [Products]
   *     summary: Update a product by ID
   *     parameters:
   *       - in: path
   *         name: id
   *         schema:
   *           type: integer
   *         required: true
   *         description: Product ID
   *     requestBody:
   *        description: Product data to update
   *        required: true
   *        content:
   *           application/json:
   *            schema:
   *             type: object
   *             properties:
   *              name:
   *               type: string
   *               minLength: 1
   *              description:
   *               type: string
   *              price:
   *               type: number
   *               minimum: 0
   *              stock:
   *               type: integer
   *               minimum: 0
   *     responses:
   *       200:
   *         description: UPDATE_RECORD_SUCCESS
   */
  fastify.put(
    "/:id",
    { schema: { body: ProductUpdateBody } },
    async (request, reply) => {
      const { productService } = fastify.diContainer.cradle;
      const { id } = request.params as any;
      const body   = request.body as any;

      const product = await productService.update(Number(id), body);

      return reply.send(
        httpResponse(200, httpResponseCode.UPDATE_RECORD_SUCCESS, product),
      );
    },
  );

  /**
   * @swagger
   * /products/{id}:
   *   delete:
   *     tags: [Products]
   *     summary: Delete a product by ID
   *     parameters:
   *       - in: path
   *         name: id
   *         schema:
   *           type: integer
   *         required: true
   *         description: Product ID
   *     responses:
   *       200:
   *         description: DELETE_RECORD_SUCCESS
   */
  fastify.delete("/:id", async (request, reply) => {
    const { productService } = fastify.diContainer.cradle;
    const { id } = request.params as any;

    await productService.remove(Number(id));

    return reply.send(
      httpResponse(200, httpResponseCode.DELETE_RECORD_SUCCESS, {
        message: `Product ${id} deleted successfully`,
      }),
    );
  });
};

export default products;
