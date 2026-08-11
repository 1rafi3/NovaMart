import { prisma } from '../lib/prisma';
import { AppError } from '../utils/apiResponse';
import { UserRole } from '@prisma/client';

export interface CreateReviewInput {
  rating: number;
  comment: string;
  productId: string;
}

export interface UpdateReviewInput {
  rating?: number;
  comment?: string;
}

export class ReviewService {
  static async createReview(userId: string, input: CreateReviewInput) {
    const product = await prisma.product.findFirst({
      where: { id: input.productId, isDeleted: false },
    });

    if (!product) {
      throw new AppError('Product not found', 400);
    }

    if (input.rating < 1 || input.rating > 5) {
      throw new AppError('Rating must be between 1 and 5', 400);
    }

    return prisma.review.create({
      data: {
        rating: input.rating,
        comment: input.comment,
        productId: input.productId,
        userId,
      },
      include: {
        user: { select: { id: true, name: true } },
        product: { select: { id: true, title: true } },
      },
    });
  }

  static async getAllReviews(productId?: string) {
    const where: any = { isDeleted: false };
    if (productId) {
      where.productId = productId;
    }

    return prisma.review.findMany({
      where,
      include: {
        user: { select: { id: true, name: true } },
        product: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getReviewById(id: string) {
    const review = await prisma.review.findFirst({
      where: { id, isDeleted: false },
      include: {
        user: { select: { id: true, name: true } },
        product: { select: { id: true, title: true } },
      },
    });

    if (!review) {
      throw new AppError('Review not found', 404);
    }

    return review;
  }

  static async updateReview(
    id: string,
    userId: string,
    userRole: UserRole,
    input: UpdateReviewInput
  ) {
    const existing = await this.getReviewById(id);

    if (existing.userId !== userId && userRole !== UserRole.ADMIN) {
      throw new AppError('Forbidden: You can only update your own reviews', 403);
    }

    if (input.rating && (input.rating < 1 || input.rating > 5)) {
      throw new AppError('Rating must be between 1 and 5', 400);
    }

    return prisma.review.update({
      where: { id },
      data: input,
      include: {
        user: { select: { id: true, name: true } },
        product: { select: { id: true, title: true } },
      },
    });
  }

  static async softDeleteReview(id: string, userId: string, userRole: UserRole) {
    const existing = await this.getReviewById(id);

    if (existing.userId !== userId && userRole !== UserRole.ADMIN) {
      throw new AppError('Forbidden: You can only delete your own reviews', 403);
    }

    return prisma.review.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
