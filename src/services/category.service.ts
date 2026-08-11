import { prisma } from '../lib/prisma';
import { AppError } from '../utils/apiResponse';

export interface CreateCategoryInput {
  name: string;
  description?: string;
}

export interface UpdateCategoryInput {
  name?: string;
  description?: string;
}

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class CategoryService {
  static async createCategory(input: CreateCategoryInput) {
    const slug = slugify(input.name);

    const existingCategory = await prisma.category.findFirst({
      where: {
        OR: [{ name: input.name }, { slug }],
      },
    });

    if (existingCategory) {
      if (existingCategory.isDeleted) {
        // Restore category if it was soft deleted
        return prisma.category.update({
          where: { id: existingCategory.id },
          data: {
            name: input.name,
            slug,
            description: input.description,
            isDeleted: false,
          },
        });
      }
      throw new AppError('Category with this name or slug already exists', 400);
    }

    return prisma.category.create({
      data: {
        name: input.name,
        slug,
        description: input.description,
      },
    });
  }

  static async getAllCategories() {
    return prisma.category.findMany({
      where: { isDeleted: false },
      include: {
        _count: {
          select: {
            products: {
              where: { isDeleted: false },
            },
          },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  static async getCategoryById(id: string) {
    const category = await prisma.category.findFirst({
      where: { id, isDeleted: false },
      include: {
        products: {
          where: { isDeleted: false },
          select: {
            id: true,
            title: true,
            price: true,
            status: true,
          },
        },
      },
    });

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    return category;
  }

  static async updateCategory(id: string, input: UpdateCategoryInput) {
    await this.getCategoryById(id);

    const updateData: any = { ...input };
    if (input.name) {
      updateData.slug = slugify(input.name);
    }

    return prisma.category.update({
      where: { id },
      data: updateData,
    });
  }

  static async softDeleteCategory(id: string) {
    await this.getCategoryById(id);

    return prisma.category.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
