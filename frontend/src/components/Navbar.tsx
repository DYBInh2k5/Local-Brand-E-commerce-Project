'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, User, LogOut, Menu } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.reload();
  };

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-tighter">
              LOCAL BRAND
            </Link>
          </div>

          <div className="hidden md:flex space-x-8">
            <Link href="/shop" className="text-sm font-medium hover:text-gray-500">CỬA HÀNG</Link>
            <Link href="/collections" className="text-sm font-medium hover:text-gray-500">BỘ SƯU TẬP</Link>
            <Link href="/about" className="text-sm font-medium hover:text-gray-500">VỀ CHÚNG TÔI</Link>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium hidden sm:inline">Chào, {user.fullname}</span>
                <button onClick={handleLogout} title="Đăng xuất">
                  <LogOut className="w-5 h-5 cursor-pointer" />
                </button>
              </div>
            ) : (
              <Link href="/login" title="Đăng nhập">
                <User className="w-5 h-5 cursor-pointer" />
              </Link>
            )}
            <Link href="/cart" className="relative">
              <ShoppingBag className="w-5 h-5 cursor-pointer" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </Link>
            <Menu className="w-5 h-5 md:hidden cursor-pointer" />
          </div>
        </div>
      </div>
    </nav>
  );
}
