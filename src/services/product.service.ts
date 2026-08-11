import { prisma } from '../lib/prisma';
import { AppError } from '../utils/apiResponse';
import { ProductStatus, UserRole } from '@prisma/client';

export interface CreateProductInput {
  title: string;
  description: string;
  price: number;
  stock: number;
  status?: ProductStatus;
  categoryId: string;
}

export interface UpdateProductInput {
  title?: string;
  description?: string;
  price?: number;
  stock?: number;
  status?: ProductStatus;
  categoryId?: string;
}

export interface ProductQuery {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  status?: ProductStatus;
  minPrice?: number;
  maxPrice?: number;
}

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class ProductService {
  static async createProduct(userId: string, input: CreateProductInput) {
    const category = await prisma.category.findFirst({
      where: { id: input.categoryId, isDeleted: false },
    });

    if (!category) {
      throw new AppError('Category not found', 400);
    }

    const baseSlug = slugify(input.title);
    const slug = `${baseSlug}-${Date.now().toString().slice(-6)}`;

    return prisma.product.create({
      data: {
        title: input.title,
        slug,
        description: input.description,
        price: input.price,
        stock: input.stock,
        status: input.status || ProductStatus.AVAILABLE,
        categoryId: input.categoryId,
        userId,
      },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
        seller: {
          select: { id: true, name: true, email: true },
        },
      },
    });
  }

  static async getAllProducts(query: ProductQuery) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = { isDeleted: false };

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }

    if (query.status) {
      where.status = query.status;
    }

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      where.price = {};
      if (query.minPrice !== undefined) where.price.gte = Number(query.minPrice);
      if (query.maxPrice !== undefined) where.price.lte = Number(query.maxPrice);
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        include: {
          category: {
            select: { id: true, name: true, slug: true },
          },
          seller: {
            select: { id: true, name: true, email: true },
          },
          _count: {
            select: {
              reviews: { where: { isDeleted: false } },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      products,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  static async getProductById(id: string) {
    const product = await prisma.product.findFirst({
      where: { id, isDeleted: false },
      include: {
        category: {
          select: { id: true, name: true, slug: true, description: true },
        },
        seller: {
          select: { id: true, name: true, email: true, role: true },
        },
        reviews: {
          where: { isDeleted: false },
          include: {
            user: { select: { id: true, name: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!product) {
      throw new AppError('Product not found', 404);
    }

    return product;
  }

  static async updateProduct(
    id: string,
    userId: string,
    userRole: UserRole,
    input: UpdateProductInput
  ) {
    const existing = await this.getProductById(id);

    if (existing.userId !== userId && userRole !== UserRole.ADMIN) {
      throw new AppError('Forbidden: You can only update your own products', 403);
    }

    if (input.categoryId) {
      const category = await prisma.category.findFirst({
        where: { id: input.categoryId, isDeleted: false },
      });
      if (!category) {
        throw new AppError('Category not found', 400);
      }
    }

    const updateData: any = { ...input };
    if (input.title) {
      const baseSlug = slugify(input.title);
      updateData.slug = `${baseSlug}-${Date.now().toString().slice(-6)}`;
    }

    return prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        seller: { select: { id: true, name: true, email: true } },
      },
    });
  }

  static async softDeleteProduct(id: string, userId: string, userRole: UserRole) {
    const existing = await this.getProductById(id);

    if (existing.userId !== userId && userRole !== UserRole.ADMIN) {
      throw new AppError('Forbidden: You can only delete your own products', 403);
    }

    return prisma.product.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
