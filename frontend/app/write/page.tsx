'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import { diaryAPI } from '@/lib/api';

export default function WritePage() {
  const [text, setText] = useState('');
  const [space, setSpace] = useState('personal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim()) {
      toast.error('请输入日记内容');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await diaryAPI.createDiary({
        text,
        images: [],
        space
      });
      
      toast.success('日记保存成功');
      router.push('/');
    } catch (error: any) {
      toast.error(error.response?.data?.message || '保存失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">写日记</h1>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="space" className="block text-sm font-medium text-gray-700 mb-1">
                空间
              </label>
              <select
                id="space"
                value={space}
                onChange={(e) => setSpace(e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="personal">个人空间</option>
                <option value="couple">情侣空间</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-1">
                内容
              </label>
              <textarea
                id="text"
                rows={10}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="今天发生了什么..."
                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
              />
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {isSubmitting ? '保存中...' : '保存'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}