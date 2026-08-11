import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { UpdateUserSchema } from '../validators';
import { UserRole } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.get('/', authorize(UserRole.ADMIN), UserController.getAllUsers);
router.get('/:id', UserController.getUserById);
router.patch('/:id', validate(UpdateUserSchema), UserController.updateUser);
router.delete('/:id', authorize(UserRole.ADMIN), UserController.deleteUser);

export default router;
