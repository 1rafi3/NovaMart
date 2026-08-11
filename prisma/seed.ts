import { PrismaClient, UserRole, ProductStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const adminPassword = await bcrypt.hash('Admin@123456', 10);
  const userPassword = await bcrypt.hash('User@123456', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: adminPassword,
      name: 'System Admin',
      role: UserRole.ADMIN,
    },
  });

  const john = await prisma.user.create({
    data: {
      email: 'john@example.com',
      password: userPassword,
      name: 'John Doe',
      role: UserRole.USER,
    },
  });

  const jane = await prisma.user.create({
    data: {
      email: 'jane@example.com',
      password: userPassword,
      name: 'Jane Smith',
      role: UserRole.USER,
    },
  });

  console.log('✅ Users created');

  // Create Categories
  const electronics = await prisma.category.create({
    data: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Gadgets, devices, and accessories',
    },
  });

  const fashion = await prisma.category.create({
    data: {
      name: 'Fashion & Apparel',
      slug: 'fashion-apparel',
      description: 'Modern clothing, shoes, and lifestyle items',
    },
  });

  const homeLiving = await prisma.category.create({
    data: {
      name: 'Home & Living',
      slug: 'home-living',
      description: 'Furniture, kitchenware, and decor',
    },
  });

  console.log('✅ Categories created');

  // Create Products
  const laptop = await prisma.product.create({
    data: {
      title: 'Pro UltraBook 15"',
      slug: 'pro-ultrabook-15',
      description: 'High performance laptop with 32GB RAM and 1TB SSD',
      price: 1299.99,
      stock: 25,
      status: ProductStatus.AVAILABLE,
      categoryId: electronics.id,
      userId: admin.id,
    },
  });

  const headphones = await prisma.product.create({
    data: {
      title: 'Wireless Noise Canceling Headphones',
      slug: 'wireless-noise-canceling-headphones',
      description: 'Premium sound experience with 40-hour battery life',
      price: 249.50,
      stock: 50,
      status: ProductStatus.AVAILABLE,
      categoryId: electronics.id,
      userId: john.id,
    },
  });

  const jacket = await prisma.product.create({
    data: {
      title: 'Classic Leather Jacket',
      slug: 'classic-leather-jacket',
      description: 'Genuine leather jacket with vintage finish',
      price: 189.99,
      stock: 12,
      status: ProductStatus.AVAILABLE,
      categoryId: fashion.id,
      userId: jane.id,
    },
  });

  console.log('✅ Products created');

  // Create Reviews
  await prisma.review.create({
    data: {
      rating: 5,
      comment: 'Absolutely love this laptop! Lightning fast and super slick design.',
      userId: john.id,
      productId: laptop.id,
    },
  });

  await prisma.review.create({
    data: {
      rating: 4,
      comment: 'Great audio clarity and noise cancellation. Very comfortable.',
      userId: jane.id,
      productId: headphones.id,
    },
  });

  console.log('✅ Reviews created');
  console.log('🌱 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
