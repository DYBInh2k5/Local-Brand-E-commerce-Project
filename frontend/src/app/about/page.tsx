'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold uppercase tracking-widest mb-8 text-center">Về Chúng Tôi</h1>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-xl font-bold uppercase mb-4">Câu Chuyện Của Chúng Tôi</h2>
            <p className="text-gray-600 leading-relaxed">
              LOCAL BRAND được thành lập với sứ mệnh mang đến những thiết kế thời trang độc đáo, 
              phản ánh cá tính và phong cách sống của giới trẻ Việt Nam. Chúng tôi tin rằng 
              thời trang không chỉ là quần áo - đó là cách bạn thể hiện bản thân.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-xl font-bold uppercase mb-4">Giá Trị Cốt Lõi</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="font-bold mr-2">■</span>
                <span><strong>Chất Lượng:</strong> Mỗi sản phẩm đều được chọn lọc kỹ lưỡng, từ chất liệu đến từng đường kim mũi chỉ.</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">■</span>
                <span><strong>Độc Đáo:</strong> Thiết kế riêng biệt, không trộn lẫn với bất kỳ ai.</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">■</span>
                <span><strong>Bền Vững:</strong> Chúng tôi cam kết với môi trường qua việc sử dụng vật liệu thân thiện.</span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">■</span>
                <span><strong>Cộng Đồng:</strong> Xây dựng cộng đồng yêu thời trang nội địa.</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-xl font-bold uppercase mb-4">Liên Hệ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold mb-2">Địa Chỉ</h3>
                <p className="text-gray-600 text-sm">123 Đường ABC, Quận 1, TP.HCM</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Hotline</h3>
                <p className="text-gray-600 text-sm">0901 234 567</p>
              </div>
              <div>
                <h3 className="font-bold mb-2">Email</h3>
                <p className="text-gray-600 text-sm">contact@localbrand.vn</p>
              </div>
            </div>
          </section>

          <section className="text-center">
            <p className="text-gray-600 mb-4">Sẵn sàng khám phá bộ sưu tập của chúng tôi?</p>
            <Link href="/shop" className="inline-block bg-black text-white px-8 py-3 font-bold hover:bg-gray-800 transition">
              MUA NGAY
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}