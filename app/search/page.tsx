'use client';

import Link from 'next/link';

const SPOTS = [
  { id: 1, name: '下北沢オープンプレイス', distance: '300m', items: 12, rating: 4.5 },
  { id: 2, name: '世田谷コミュニティセンター', distance: '800m', items: 5, rating: 3.8 },
];

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="sticky top-0 bg-white shadow-sm p-4 z-10">
        <div className="relative">
          <input type="text" placeholder="欲しいもの、スポット名..." className="w-full bg-gray-100 rounded-full py-3 px-10 text-sm outline-none" />
          <span className="absolute left-4 top-3 text-gray-400">🔍</span>
        </div>
      </header>
      
      <main className="p-4 space-y-4">
        <h2 className="text-sm font-bold text-gray-500">近くのスポット・口コミ</h2>
        {SPOTS.map((spot) => (
          <div key={spot.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between">
            <div>
              <h3 className="font-bold text-gray-800">{spot.name}</h3>
              <div className="text-xs text-gray-500 mt-1">📍 {spot.distance} 📦 {spot.items}品</div>
            </div>
            <div className="text-yellow-500 font-bold">★ {spot.rating}</div>
          </div>
        ))}
      </main>

      <nav className="fixed bottom-0 w-full bg-white border-t py-2 px-6 flex justify-between items-center text-xs text-gray-500">
        <Link href="/" className="flex flex-col items-center">
          <span className="text-xl">🏠</span>
          <span>ホーム</span>
        </Link>
        <div className="flex flex-col items-center text-teal-600">
          <span className="text-xl">🔍</span>
          <span>検索</span>
        </div>
        <div className="-mt-6 bg-teal-500 rounded-full p-4 shadow-lg text-white">
          <span className="text-2xl">📷</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl">💬</span>
          <span>通知</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-xl">👤</span>
          <span>私のこと</span>
        </div>
      </nav>
    </div>
  );
}