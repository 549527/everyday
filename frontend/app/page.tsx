'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import Header from './components/Header';
import { diaryAPI } from '@/lib/api';

type Diary = {
  id: number;
  text: string;
  images: string[];
  created_at: string;
  updated_at: string;
  user_id: number;
  space: string;
};

export default function Home() {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [space, setSpace] = useState('personal');
  const router = useRouter();

  useEffect(() => {
    // 检查用户是否已登录
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchDiaries();
  }, [space]);

  const fetchDiaries = async (pageNum = 1) => {
    setLoading(true);
    try {
      const response = await diaryAPI.getDiaries({
        page: pageNum,
        per_page: 10,
        space
      });
      
      if (pageNum === 1) {
        setDiaries(response.data.items);
      } else {
        setDiaries(prev => [...prev, ...response.data.items]);
      }
      
      setPage(pageNum);
      setHasMore(response.data.items.length === 10);
    } catch (error: any) {
      toast.error(error.response?.data?.message || '获取日记失败');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchDiaries(page + 1);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这篇日记吗？')) return;
    
    try {
      await diaryAPI.deleteDiary(id);
      setDiaries(diaries.filter(diary => diary.id !== id));
      toast.success('日记已删除');
    } catch (error: any) {
      toast.error(error.response?.data?.message || '删除失败');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">我的日记</h1>
            <div className="flex items-center">
              <select
                value={space}
                onChange={(e) => setSpace(e.target.value)}
                className="mr-4 block pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="personal">个人空间</option>
                <option value="couple">情侣空间</option>
              </select>
              <button
                onClick={() => router.push('/write')}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                写日记
              </button>
            </div>
          </div>
          
          {loading && diaries.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">加载中...</p>
            </div>
          ) : diaries.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">还没有日记，开始写第一篇吧！</p>
            </div>
          ) : (
            <div className="space-y-6">
              {diaries.map((diary) => (
                <div key={diary.id} className="bg-white overflow-hidden shadow rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <div className="flex justify-between items-start">
                      <div className="text-sm text-gray-500">
                        {formatDate(diary.created_at)}
                        {diary.space === 'couple' && (
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
                            情侣空间
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => handleDelete(diary.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        删除
                      </button>
                    </div>
                    <div className="mt-2 text-gray-900 whitespace-pre-wrap">
                      {diary.text}
                    </div>
                  </div>
                </div>
              ))}
              
              {hasMore && (
                <div className="text-center py-4">
                  <button
                    onClick={loadMore}
                    disabled={loading}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    {loading ? '加载中...' : '加载更多'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}