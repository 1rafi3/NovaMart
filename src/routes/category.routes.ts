import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { CreateCategorySchema, UpdateCategorySchema } from '../validators';
import { UserRole } from '@prisma/client';

const router = Router();

router.get('/', CategoryController.getAllCategories);
router.get('/:id', CategoryController.getCategoryById);

router.post(
  '/',
  authenticate,
  authorize(UserRole.ADMIN),
  validate(CreateCategorySchema),
  CategoryController.createCategory
);

router.patch(
  '/:id',
  authenticate,
  authorize(UserRole.ADMIN),
  validate(UpdateCategorySchema),
  CategoryController.updateCategory
);

router.delete(
  '/:id',
  authenticate,
  authorize(UserRole.ADMIN),
  CategoryController.deleteCategory
);

export default router;
