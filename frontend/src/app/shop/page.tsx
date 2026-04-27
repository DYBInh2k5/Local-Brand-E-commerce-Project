'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/api';
import Link from 'next/link';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/products'),
          api.get('/products/categories')
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error('Error fetching data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p: any) => p.categoryId === selectedCategory)
    : products;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold uppercase tracking-widest mb-8 text-center">Cửa Hàng</h1>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-64 flex-shrink-0">
            <h3 className="font-bold uppercase tracking-wide mb-4">Danh Mục</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`text-sm ${!selectedCategory ? 'font-bold text-black' : 'text-gray-600 hover:text-black'}`}
                >
                  Tất cả
                </button>
              </li>
              {categories.map((cat: any) => (
                <li key={cat.id}>
                  <button
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`text-sm ${selectedCategory === cat.id ? 'font-bold text-black' : 'text-gray-600 hover:text-black'}`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <main className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3,4,5,6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[3/4] bg-gray-200 mb-4"></div>
                    <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product: any) => (
                  <div key={product.id} className="group">
                    <Link href={`/product/${product.slug}`}>
                      <div className="aspect-[3/4] bg-gray-100 mb-4 overflow-hidden relative cursor-pointer">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0].url}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                        )}
                        <div className="absolute bottom-0 left-0 w-full p-4 opacity-0 group-hover:opacity-100 transition duration-300">
                          <button className="w-full bg-white text-black py-2 text-sm font-bold shadow-lg">THÊM VÀO GIỎ</button>
                        </div>
                      </div>
                    </Link>
                    <h3 className="text-sm font-bold uppercase tracking-tight">{product.name}</h3>
                    <p className="text-sm text-gray-600">
                      {product.salePrice ? (
                        <>
                          <span className="line-through mr-2">{product.basePrice.toLocaleString('vi-VN')}đ</span>
                          <span className="text-black font-bold">{product.salePrice.toLocaleString('vi-VN')}đ</span>
                        </>
                      ) : (
                        <span>{product.basePrice.toLocaleString('vi-VN')}đ</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {!loading && filteredProducts.length === 0 && (
              <div className="text-center py-16 text-gray-500">
                Không có sản phẩm nào
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}