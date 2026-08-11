import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { CreateProductSchema, UpdateProductSchema } from '../validators';

const router = Router();

router.get('/', ProductController.getAllProducts);
router.get('/:id', ProductController.getProductById);

router.post(
  '/',
  authenticate,
  validate(CreateProductSchema),
  ProductController.createProduct
);

router.patch(
  '/:id',
  authenticate,
  validate(UpdateProductSchema),
  ProductController.updateProduct
);

router.delete('/:id', authenticate, ProductController.deleteProduct);

export default router;
