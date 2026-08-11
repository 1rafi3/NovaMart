import { z } from 'zod';
import { UserRole, ProductStatus } from '@prisma/client';

export const RegisterSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
    name: z.string().min(2, 'Name must be at least 2 characters long'),
    role: z.nativeEnum(UserRole).optional(),
  }),
});

export const LoginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(1, 'Password is required'),
  }),
});

export const UpdateUserSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    role: z.nativeEnum(UserRole).optional(),
  }),
});

export const CreateCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Category name is required'),
    description: z.string().optional(),
  }),
});

export const UpdateCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().optional(),
  }),
});

export const CreateProductSchema = z.object({
  body: z.object({
    title: z.string().min(2, 'Product title is required'),
    description: z.string().min(5, 'Description is required'),
    price: z.number().positive('Price must be greater than 0'),
    stock: z.number().int().nonnegative('Stock cannot be negative'),
    status: z.nativeEnum(ProductStatus).optional(),
    categoryId: z.string().uuid('Invalid Category ID'),
  }),
});

export const UpdateProductSchema = z.object({
  body: z.object({
    title: z.string().min(2).optional(),
    description: z.string().min(5).optional(),
    price: z.number().positive().optional(),
    stock: z.number().int().nonnegative().optional(),
    status: z.nativeEnum(ProductStatus).optional(),
    categoryId: z.string().uuid().optional(),
  }),
});

export const CreateReviewSchema = z.object({
  body: z.object({
    rating: z.number().int().min(1).max(5),
    comment: z.string().min(2, 'Comment is required'),
    productId: z.string().uuid('Invalid Product ID'),
  }),
});

export const UpdateReviewSchema = z.object({
  body: z.object({
    rating: z.number().int().min(1).max(5).optional(),
    comment: z.string().min(2).optional(),
  }),
});
