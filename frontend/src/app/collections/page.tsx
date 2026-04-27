'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/api';
import Link from 'next/link';

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function CollectionsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [productsByCategory, setProductsByCategory] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesRes = await api.get('/products/categories');
        setCategories(categoriesRes.data);

        const productsRes = await api.get('/products');
        const products = productsRes.data;

        const grouped: Record<string, any[]> = {};
        products.forEach((product: any) => {
          const catId = product.categoryId;
          if (!grouped[catId]) grouped[catId] = [];
          grouped[catId].push(product);
        });
        setProductsByCategory(grouped);
      } catch (err) {
        console.error('Error fetching data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold uppercase tracking-widest mb-8 text-center">Bộ Sưu Tập</h1>

        {loading ? (
          <div className="space-y-12">
            {[1, 2].map((i) => (
              <div key={i}>
                <h2 className="text-xl font-bold uppercase mb-4">Loading...</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="animate-pulse">
                      <div className="aspect-[3/4] bg-gray-200 mb-2"></div>
                      <div className="h-4 bg-gray-200 w-3/4"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            {categories.map((category) => {
              const products = productsByCategory[category.id] || [];
              if (products.length === 0) return null;

              return (
                <section key={category.id}>
                  <h2 className="text-xl font-bold uppercase tracking-wide mb-4 border-b pb-2">
                    {category.name}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {products.slice(0, 4).map((product: any) => (
                      <div key={product.id} className="group">
                        <Link href={`/product/${product.slug}`}>
                          <div className="aspect-[3/4] bg-gray-100 mb-2 overflow-hidden relative cursor-pointer">
                            {product.images?.[0] ? (
                              <img
                                src={product.images[0].url}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                            )}
                          </div>
                          <h3 className="text-sm font-bold uppercase tracking-tight">{product.name}</h3>
                          <p className="text-sm text-gray-600">
                            {product.salePrice ? (
                              <>
                                <span className="line-through mr-1">{product.basePrice.toLocaleString('vi-VN')}đ</span>
                                <span className="text-black font-bold">{product.salePrice.toLocaleString('vi-VN')}đ</span>
                              </>
                            ) : (
                              <span>{product.basePrice.toLocaleString('vi-VN')}đ</span>
                            )}
                          </p>
                        </Link>
                      </div>
                    ))}
                  </div>
                  {products.length > 4 && (
                    <div className="mt-4 text-center">
                      <Link href={`/shop?category=${category.slug}`} className="text-sm font-bold uppercase hover:underline">
                        Xem thêm →
                      </Link>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

        {!loading && categories.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            Chưa có bộ sưu tập nào
          </div>
        )}
      </div>
    </div>
  );
}