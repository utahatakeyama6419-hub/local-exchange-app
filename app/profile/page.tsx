'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('ゲストユーザー');
  const [bio, setBio] = useState('こんにちは！世田谷区で雑貨を探しています。');

  // 自分の投稿データ（ダミー）
  const [myPosts, setMyPosts] = useState([
    { id: 1, title: '子供服サイズ100', price: '無料', image: '👕', status: 'published' },
    { id: 2, title: '読まなくなった小説まとめ', price: '¥500', image: '📚', status: 'published' },
  ]);

  // 投稿を削除する機能
  const handleDelete = (id: number) => {
    if (confirm('本当に削除しますか？')) {
      setMyPosts(myPosts.filter((post) => post.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* ヘッダー */}
      <header className="fixed top-0 w-full bg-white shadow-sm z-10 px-4 py-3 flex justify-between items-center">
        <h1 className="font-bold text-gray-800">マイページ</h1>
        <button 
          onClick={() => setIsEditing(!isEditing)} 
          className="text-teal-600 font-bold text-sm"
        >
          {isEditing ? '完了' : '編集'}
        </button>
      </header>

      <main className="pt-16 px-4 space-y-6">
        {/* プロフィール情報 */}
        <div className="bg-white p-6 rounded-xl shadow-sm text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto flex items-center justify-center text-4xl mb-4">
            👤
          </div>
          
          {isEditing ? (
            <div className="space-y-3">
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                className="w-full text-center border-b-2 border-teal-500 focus:outline-none text-lg font-bold p-1"
              />
              <textarea 
                value={bio} 
                onChange={(e) => setBio(e.target.value)}
                className="w-full border p-2 rounded text-sm text-gray-600 h-20"
              />
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold text-gray-800">{name}</h2>
              <p className="text-sm text-gray-500 mt-2">{bio}</p>
            </div>
          )}
        </div>

        {/* 自分の投稿リスト */}
        <div>
          <h3 className="font-bold text-gray-600 mb-3 text-sm">出品した商品</h3>
          <div className="space-y-3">
            {myPosts.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-4">出品中の商品はありません</p>
            ) : (
              myPosts.map((post) => (
                <div key={post.id} className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-xl">
                      {post.image}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-800">{post.title}</p>
                      <p className="text-teal-600 text-xs font-bold">{post.price}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(post.id)}
                    className="text-red-500 text-xs border border-red-500 px-3 py-1 rounded-full hover:bg-red-50"
                  >
                    削除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      {/* 下部メニュー */}
      <nav className="fixed bottom-0 w-full bg-white border-t py-2 px-6 flex justify-between items-center text-xs text-gray-500">
        <Link href="/" className="flex flex-col items-center hover:text-teal-600">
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
        <Link href="/profile" className="flex flex-col items-center text-teal-600">
          <span className="text-xl">👤</span>
          <span>私のこと</span>
        </Link>
      </nav>
    </div>
  );
}