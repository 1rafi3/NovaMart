import { Response, NextFunction } from 'express';
import { ProductService } from '../services/product.service';
import { sendSuccess } from '../utils/apiResponse';
import { AuthenticatedRequest } from '../types';

export class ProductController {
  static async createProduct(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const product = await ProductService.createProduct(userId, req.body);
      return sendSuccess(res, 'Product created successfully', product, 201);
    } catch (error) {
      next(error);
    }
  }

  static async getAllProducts(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const result = await ProductService.getAllProducts(req.query as any);
      return sendSuccess(
        res,
        'Products retrieved successfully',
        result.products,
        200,
        result.meta
      );
    } catch (error) {
      next(error);
    }
  }

  static async getProductById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const product = await ProductService.getProductById(req.params.id as string);
      return sendSuccess(res, 'Product retrieved successfully', product, 200);
    } catch (error) {
      next(error);
    }
  }

  static async updateProduct(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const role = req.user!.role;
      const product = await ProductService.updateProduct(
        req.params.id as string,
        userId,
        role,
        req.body
      );
      return sendSuccess(res, 'Product updated successfully', product, 200);
    } catch (error) {
      next(error);
    }
  }

  static async deleteProduct(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const role = req.user!.role;
      const product = await ProductService.softDeleteProduct(req.params.id as string, userId, role);
      return sendSuccess(res, 'Product soft-deleted successfully', product, 200);
    } catch (error) {
      next(error);
    }
  }
}
