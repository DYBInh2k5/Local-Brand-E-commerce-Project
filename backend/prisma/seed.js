const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.voucher.deleteMany();

  // Create Categories
  const categoryTshirt = await prisma.category.create({
    data: {
      name: 'T-Shirt',
      slug: 't-shirt',
    },
  });

  const categoryHoodie = await prisma.category.create({
    data: {
      name: 'Hoodie',
      slug: 'hoodie',
    },
  });

  // Create Products
  const products = [
    {
      name: 'Classic White Tee',
      slug: 'classic-white-tee',
      description: 'A premium cotton white t-shirt for daily wear.',
      basePrice: 250000,
      salePrice: 199000,
      categoryId: categoryTshirt.id,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800' },
        ],
      },
      variants: {
        create: [
          { size: 'M', color: 'White', stock: 50, sku: 'TS-WHT-M' },
          { size: 'L', color: 'White', stock: 30, sku: 'TS-WHT-L' },
        ],
      },
    },
    {
      name: 'Oversized Black Hoodie',
      slug: 'oversized-black-hoodie',
      description: 'Comfortable oversized hoodie with premium fabric.',
      basePrice: 550000,
      salePrice: 499000,
      categoryId: categoryHoodie.id,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
        ],
      },
      variants: {
        create: [
          { size: 'L', color: 'Black', stock: 20, sku: 'HD-BLK-L' },
          { size: 'XL', color: 'Black', stock: 15, sku: 'HD-BLK-XL' },
        ],
      },
    },
    {
      name: 'Graphic Print Tee',
      slug: 'graphic-print-tee',
      description: 'Streetwear graphic print t-shirt.',
      basePrice: 350000,
      salePrice: null,
      categoryId: categoryTshirt.id,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800' },
        ],
      },
      variants: {
        create: [
          { size: 'M', color: 'Grey', stock: 40, sku: 'TS-GRY-M' },
        ],
      },
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
