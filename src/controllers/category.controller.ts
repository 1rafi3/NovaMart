import { Request, Response, NextFunction } from 'express';
import { CategoryService } from '../services/category.service';
import { sendSuccess } from '../utils/apiResponse';

export class CategoryController {
  static async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.createCategory(req.body);
      return sendSuccess(res, 'Category created successfully', category, 201);
    } catch (error) {
      next(error);
    }
  }

  static async getAllCategories(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await CategoryService.getAllCategories();
      return sendSuccess(res, 'Categories retrieved successfully', categories, 200);
    } catch (error) {
      next(error);
    }
  }

  static async getCategoryById(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.getCategoryById(req.params.id as string);
      return sendSuccess(res, 'Category retrieved successfully', category, 200);
    } catch (error) {
      next(error);
    }
  }

  static async updateCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.updateCategory(req.params.id as string, req.body);
      return sendSuccess(res, 'Category updated successfully', category, 200);
    } catch (error) {
      next(error);
    }
  }

  static async deleteCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await CategoryService.softDeleteCategory(req.params.id as string);
      return sendSuccess(res, 'Category soft-deleted successfully', category, 200);
    } catch (error) {
      next(error);
    }
  }
}
