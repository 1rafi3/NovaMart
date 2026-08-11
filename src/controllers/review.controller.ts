import { Response, NextFunction } from 'express';
import { ReviewService } from '../services/review.service';
import { sendSuccess } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../types';

export class ReviewController {
  static async createReview(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const review = await ReviewService.createReview(userId, req.body);
      return sendSuccess(res, 'Review submitted successfully', review, 201);
    } catch (error) {
      next(error);
    }
  }

  static async getAllReviews(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const productId = req.query.productId as string | undefined;
      const reviews = await ReviewService.getAllReviews(productId);
      return sendSuccess(res, 'Reviews retrieved successfully', reviews, 200);
    } catch (error) {
      next(error);
    }
  }

  static async getReviewById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const review = await ReviewService.getReviewById(req.params.id as string);
      return sendSuccess(res, 'Review retrieved successfully', review, 200);
    } catch (error) {
      next(error);
    }
  }

  static async updateReview(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const role = req.user!.role;
      const review = await ReviewService.updateReview(
        req.params.id as string,
        userId,
        role,
        req.body
      );
      return sendSuccess(res, 'Review updated successfully', review, 200);
    } catch (error) {
      next(error);
    }
  }

  static async deleteReview(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const role = req.user!.role;
      const review = await ReviewService.softDeleteReview(req.params.id as string, userId, role);
      return sendSuccess(res, 'Review soft-deleted successfully', review, 200);
    } catch (error) {
      next(error);
    }
  }
}
