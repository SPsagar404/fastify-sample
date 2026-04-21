import type { PrismaClient } from "../generated/prisma";

class ProductService {
  readonly #product;

  constructor(prisma: PrismaClient) {
    this.#product = prisma.product;
  }

  // CREATE — like repository.save(entity)
  async create(data: {
    name: string;
    description?: string;
    price: number;
    stock?: number;
  }) {
    return this.#product.create({ data });
  }

  // READ ALL — like repository.findAll(PageRequest.of(page, limit))
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [records, total] = await Promise.all([
      this.#product.findMany({
        skip,
        take:    limit,
        orderBy: { createdAt: "desc" },
      }),
      this.#product.count(),
    ]);

    return {
      data: records,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // READ ONE — like repository.findById(id).orElseThrow()
  async findOne(id: number) {
    const record = await this.#product.findUnique({ where: { id } });

    if (!record) {
      const error: any = new Error(`Product with id ${id} not found`);
      error.statusCode = 404;
      throw error;
    }

    return record;
  }

  // UPDATE — like repository.save(updatedEntity)
  async update(
    id: number,
    data: { name?: string; description?: string; price?: number; stock?: number },
  ) {
    await this.findOne(id); // throws 404 if not found
    return this.#product.update({ where: { id }, data });
  }

  // DELETE — like repository.deleteById(id)
  async remove(id: number) {
    await this.findOne(id); // throws 404 if not found
    return this.#product.delete({ where: { id } });
  }
}

export default ProductService;
