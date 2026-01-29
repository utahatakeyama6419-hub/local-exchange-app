'use client';

import { useState } from 'react';
import Link from 'next/link';

const MOCK_ITEMS = [
  { id: 1, title: '使わなくなった自転車', price: '¥5,000', location: '世田谷区', image: '🚲', type: 'recommend' },
  { id: 2, title: '観葉植物（モンステラ）', price: '交換希望', location: '目黒区', image: '🌿', type: 'recommend' },
  { id: 3, title: '余ったお米 5kg', price: '¥1,500', location: '杉並区', image: '🌾', type: 'recommend' },
  { id: 4, title: '子供服サイズ100', price: '無料', location: '世田谷区', image: '👕', type: 'following' },
  { id: 5, title: '読まなくなった小説まとめ', price: '¥500', location: '渋谷区', image: '📚', type: 'following' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<'recommend' | 'following'>('recommend');
  const displayItems = MOCK_ITEMS.filter((item) => item.type === activeTab);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="fixed top-0 w-full bg-white shadow-sm z-10">
        <div className="flex justify-between items-center px-4 py-3">
          <h1 className="text-xl font-bold text-teal-600">Local Exchange</h1>
          <button className="p-2 text-gray-600">🔔</button>
        </div>
        <div className="flex border-b">
          <button onClick={() => setActiveTab('recommend')} className={`flex-1 py-3 text-sm font-medium ${activeTab === 'recommend' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}>おすすめ</button>
          <button onClick={() => setActiveTab('following')} className={`flex-1 py-3 text-sm font-medium ${activeTab === 'following' ? 'text-teal-600 border-b-2 border-teal-600' : 'text-gray-500'}`}>フォロー中</button>
        </div>
      </header>

      <main className="pt-28 px-4">
        <div className="grid grid-cols-2 gap-4">
          {displayItems.map((item) => (
            /* ↓↓↓ ここを変更しました（クリックで詳細へ） ↓↓↓ */
            <Link key={item.id} href={`/items/${item.id}`} className="block">
              <div className="bg-white rounded-lg shadow overflow-hidden h-full">
                <div className="h-32 bg-gray-200 flex items-center justify-center text-4xl">{item.image}</div>
                <div className="p-3">
                  <h3 className="font-bold text-sm text-gray-800 truncate">{item.title}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-teal-600 font-bold text-sm">{item.price}</span>
                    <span className="text-xs text-gray-500">📍{item.location}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <nav className="fixed bottom-0 w-full bg-white border-t py-2 px-6 flex justify-between items-center text-xs text-gray-500">
        <Link href="/" className="flex flex-col items-center text-teal-600">
          <span className="text-xl">🏠</span>
          <span>ホーム</span>
        </Link>
        <Link href="/search" className="flex flex-col items-center hover:text-teal-600">
          <span className="text-xl">🔍</span>
          <span>検索</span>
        </Link>
        <Link href="/sell" className="-mt-6 bg-teal-500 rounded-full p-4 shadow-lg text-white">
          <span className="text-2xl">📷</span>
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-xl">💬</span>
          <span>通知</span>
        </div>
        <Link href="/profile" className="flex flex-col items-center hover:text-teal-600">
          <span className="text-xl">👤</span>
          <span>私のこと</span>
        </Link>
      </nav>
    </div>
  );
}