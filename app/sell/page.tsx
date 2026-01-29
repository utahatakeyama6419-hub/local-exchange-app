'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SellPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');

  const CATEGORIES = ['家具・家電', '服・ファッション', '本・マンガ', '植物', '食べ物', 'その他'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* ヘッダー */}
      <header className="fixed top-0 w-full bg-white shadow-sm z-10 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-gray-500 text-sm">✕ キャンセル</Link>
        <h1 className="font-bold text-gray-800">出品する</h1>
        <button className="text-teal-600 font-bold text-sm">公開</button>
      </header>

      <main className="pt-16 px-4 space-y-6">
        {/* 写真アップロード（ダミー） */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-300 text-gray-400">
          <span className="text-4xl mb-2">📷</span>
          <span className="text-sm">写真を撮る / アルバムから選択</span>
        </div>

        {/* 商品情報入力 */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">商品名</label>
            <input 
              type="text" 
              className="w-full p-3 rounded-lg border border-gray-200 focus:outline-teal-500"
              placeholder="例：使わなくなった自転車"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">説明文</label>
            <textarea 
              className="w-full p-3 rounded-lg border border-gray-200 focus:outline-teal-500 h-24"
              placeholder="色、サイズ、状態などを詳しく書きましょう"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* カテゴリ（ハッシュタグ風） */}
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">カテゴリ（ハッシュタグ）</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                    category === cat 
                      ? 'bg-teal-600 text-white border-teal-600' 
                      : 'bg-white text-gray-500 border-gray-300'
                  }`}
                >
                  #{cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1">価格（¥0で無料交換）</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-500">¥</span>
              <input 
                type="number" 
                className="w-full pl-8 p-3 rounded-lg border border-gray-200 focus:outline-teal-500"
                placeholder="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>
        </div>
      </main>

      {/* 下部メニュー */}
      <nav className="fixed bottom-0 w-full bg-white border-t py-2 px-6 flex justify-between items-center text-xs text-gray-500">
        <Link href="/" className="flex flex-col items-center">
          <span className="text-xl">🏠</span>
          <span>ホーム</span>
        </Link>
        <Link href="/search" className="flex flex-col items-center">
          <span className="text-xl">🔍</span>
          <span>検索</span>
        </Link>
        <div className="-mt-6 bg-teal-600 rounded-full p-4 shadow-lg text-white">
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