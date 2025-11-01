'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import { coupleAPI } from '@/lib/api';

type Couple = {
  id: number;
  user1_id: number;
  user2_id: number;
  status: string;
  created_at: string;
  user1: {
    id: number;
    display_name: string;
    email: string;
  };
  user2: {
    id: number;
    display_name: string;
    email: string;
  };
};

export default function CouplePage() {
  const [coupleStatus, setCoupleStatus] = useState<Couple | null>(null);
  const [partnerEmail, setPartnerEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // 检查用户是否已登录
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchCoupleStatus();
  }, []);

  const fetchCoupleStatus = async () => {
    setLoading(true);
    try {
      const response = await coupleAPI.getCoupleStatus();
      setCoupleStatus(response.data);
    } catch (error: any) {
      if (error.response?.status !== 404) {
        toast.error(error.response?.data?.message || '获取情侣状态失败');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCouple = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!partnerEmail.trim()) {
      toast.error('请输入伴侣邮箱');
      return;
    }
    
    setSubmitting(true);
    
    try {
      await coupleAPI.createCouple({ partner_email: partnerEmail });
      toast.success('邀请已发送');
      fetchCoupleStatus();
      setPartnerEmail('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || '发送邀请失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAcceptCouple = async () => {
    if (!coupleStatus) return;
    
    setSubmitting(true);
    
    try {
      await coupleAPI.acceptCouple(coupleStatus.id);
      toast.success('已接受情侣邀请');
      fetchCoupleStatus();
    } catch (error: any) {
      toast.error(error.response?.data?.message || '接受邀请失败');
    } finally {
      setSubmitting(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="text-center py-10">
          <p className="text-gray-500">加载中...</p>
        </div>
      );
    }

    if (!coupleStatus) {
      return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">创建情侣关系</h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
              <p>输入你伴侣的邮箱地址，发送情侣邀请。</p>
            </div>
            <form className="mt-5 sm:flex sm:items-center" onSubmit={handleCreateCouple}>
              <div className="w-full sm:max-w-xs">
                <label htmlFor="partner-email" className="sr-only">伴侣邮箱</label>
                <input
                  type="email"
                  id="partner-email"
                  value={partnerEmail}
                  onChange={(e) => setPartnerEmail(e.target.value)}
                  className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                  placeholder="伴侣邮箱地址"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-3 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                {submitting ? '发送中...' : '发送邀请'}
              </button>
            </form>
          </div>
        </div>
      );
    }

    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const isUser1 = currentUser.id === coupleStatus.user1_id;
    const partner = isUser1 ? coupleStatus.user2 : coupleStatus.user1;
    
    if (coupleStatus.status === 'pending') {
      const isPending = isUser1;
      
      return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              {isPending ? '等待对方接受邀请' : '收到情侣邀请'}
            </h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
              {isPending ? (
                <p>你已向 {partner.display_name} ({partner.email}) 发送了情侣邀请，等待对方接受。</p>
              ) : (
                <p>{partner.display_name} ({partner.email}) 向你发送了情侣邀请。</p>
              )}
            </div>
            {!isPending && (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={handleAcceptCouple}
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:text-sm"
                >
                  {submitting ? '接受中...' : '接受邀请'}
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }
    
    return (
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">你的情侣关系</h3>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>你和 {partner.display_name} ({partner.email}) 已建立情侣关系。</p>
            <p className="mt-2">现在你们可以在情侣空间分享日记了。</p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => router.push('/write')}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:text-sm"
            >
              写情侣日记
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">情侣空间</h1>
          
          {renderContent()}
        </div>
      </main>
    </div>
  );
}