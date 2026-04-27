'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/api';
import Link from 'next/link';

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products', err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] bg-gray-100 flex items-center justify-center overflow-hidden">
        <div className="text-center z-10">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4">NEW ARRIVAL</h1>
          <p className="text-lg mb-8 tracking-widest uppercase">Bộ sưu tập mùa hè 2026</p>
          <Link href="/shop" className="bg-black text-white px-8 py-3 font-bold hover:bg-gray-800 transition">
            MUA NGAY
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-12 text-center uppercase tracking-widest">Sản phẩm nổi bật</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.length > 0 ? products.map((product: any) => (
            <div key={product.id} className="group">
              <div className="aspect-[3/4] bg-gray-100 mb-4 overflow-hidden relative">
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
          )) : (
             // Skeleton or Placeholder
             [1,2,3,4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-200 mb-4"></div>
                <div className="h-4 bg-gray-200 w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 w-1/2"></div>
              </div>
             ))
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest">LOCAL BRAND</h4>
            <p className="text-sm text-gray-400 leading-relaxed">Định hình phong cách thời trang của bạn với những thiết kế độc bản và chất lượng tốt nhất.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest">Hỗ trợ</h4>
            <ul className="text-sm text-gray-400 space-y-2">
              <li>Chính sách đổi trả</li>
              <li>Hướng dẫn chọn size</li>
              <li>Chính sách vận chuyển</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-widest">Kết nối</h4>
            <div className="flex space-x-4">
              <span className="text-sm text-gray-400">Facebook</span>
              <span className="text-sm text-gray-400">Instagram</span>
              <span className="text-sm text-gray-400">TikTok</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
