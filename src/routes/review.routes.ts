import { Router } from 'express';
import { ReviewController } from '../controllers/review.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { CreateReviewSchema, UpdateReviewSchema } from '../validators';

const router = Router();

router.get('/', ReviewController.getAllReviews);
router.get('/:id', ReviewController.getReviewById);

router.post(
  '/',
  authenticate,
  validate(CreateReviewSchema),
  ReviewController.createReview
);

router.patch(
  '/:id',
  authenticate,
  validate(UpdateReviewSchema),
  ReviewController.updateReview
);

router.delete('/:id', authenticate, ReviewController.deleteReview);

export default router;
