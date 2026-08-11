import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { sendSuccess } from '../utils/apiResponse';

export class UserController {
  static async getAllUsers(_req: Request, res: Response, next: NextFunction) {
    try {
      const users = await UserService.getAllUsers();
      return sendSuccess(res, 'Users retrieved successfully', users, 200);
    } catch (error) {
      next(error);
    }
  }

  static async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.getUserById(req.params.id as string);
      return sendSuccess(res, 'User retrieved successfully', user, 200);
    } catch (error) {
      next(error);
    }
  }

  static async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const updatedUser = await UserService.updateUser(req.params.id as string, req.body);
      return sendSuccess(res, 'User updated successfully', updatedUser, 200);
    } catch (error) {
      next(error);
    }
  }

  static async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await UserService.softDeleteUser(req.params.id as string);
      return sendSuccess(res, 'User soft-deleted successfully', result, 200);
    } catch (error) {
      next(error);
    }
  }
}
