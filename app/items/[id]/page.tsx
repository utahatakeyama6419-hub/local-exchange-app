'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(12);
  const [comment, setComment] = useState('');
  const [commentsList, setCommentsList] = useState([
    { user: 'Yamada', text: 'まだありますか？' },
    { user: 'Tanaka', text: 'サイズを教えてください！' },
  ]);

  // コメントを投稿する機能
  const handleComment = () => {
    if (comment.trim() === '') return;
    setCommentsList([...commentsList, { user: '私', text: comment }]);
    setComment('');
  };

  // いいねボタンを押した時の機能
  const toggleLike = () => {
    setLiked(!liked);
    setLikesCount(liked ? likesCount - 1 : likesCount + 1);
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* ヘッダー */}
      <header className="fixed top-0 w-full bg-transparent z-10 p-4">
        <Link href="/" className="bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-sm text-gray-600">
          ← 戻る
        </Link>
      </header>

      {/* 商品画像 */}
      <div className="h-80 bg-gray-200 flex items-center justify-center text-8xl">
        🚲
      </div>

      <div className="p-5 -mt-6 bg-white rounded-t-3xl relative z-0">
        {/* タイトルと価格 */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-1">使わなくなった自転車</h1>
          <p className="text-xl text-teal-600 font-bold">¥5,000</p>
        </div>

        {/* 出品者情報 */}
        <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">👤</div>
          <div>
            <p className="text-sm font-bold text-gray-800">Sato (世田谷区)</p>
            <p className="text-xs text-gray-500">★ 4.8 (取引50件)</p>
          </div>
        </div>

        {/* 商品説明 */}
        <div className="mb-8">
          <h2 className="font-bold text-gray-800 mb-2">商品の説明</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            3年ほど前に購入した自転車です。電動アシスト付きに買い替えたため出品します。
            タイヤの溝はまだありますが、サドルに少し傷があります。
            世田谷区付近で手渡し可能です。
          </p>
          <div className="mt-3 flex gap-2">
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">#自転車</span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">#手渡し</span>
          </div>
        </div>

        <hr className="border-gray-100 my-6" />

        {/* コメントエリア */}
        <div>
          <h2 className="font-bold text-gray-800 mb-4">コメント ({commentsList.length})</h2>
          
          {/* コメント一覧 */}
          <div className="space-y-4 mb-6">
            {commentsList.map((c, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 flex items-center justify-center text-xs">👤</div>
                <div className="bg-gray-100 px-4 py-2 rounded-2xl rounded-tl-none">
                  <p className="text-xs font-bold text-gray-600 mb-0.5">{c.user}</p>
                  <p className="text-sm text-gray-800">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* コメント入力 */}
          <div className="flex gap-2">
            <input 
              type="text" 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="質問コメントを送る..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm focus:outline-teal-500"
            />
            <button 
              onClick={handleComment}
              className="bg-teal-500 text-white rounded-full p-3 font-bold shadow-md disabled:opacity-50"
              disabled={!comment}
            >
              ➤
            </button>
          </div>
        </div>
      </div>

      {/* 下部アクションバー */}
      <div className="fixed bottom-0 w-full bg-white border-t p-4 pb-8 flex items-center justify-between gap-4">
        <button 
          onClick={toggleLike}
          className="flex flex-col items-center gap-1 text-gray-500 px-2"
        >
          <span className={`text-2xl ${liked ? 'text-red-500' : 'text-gray-400'}`}>
            {liked ? '♥' : '♡'}
          </span>
          <span className="text-xs">{likesCount}</span>
        </button>
        
        <button className="flex-1 bg-teal-600 text-white font-bold py-3 rounded-full shadow-lg">
          購入・交換を申し込む
        </button>
      </div>
    </div>
  );
}