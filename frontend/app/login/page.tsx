'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { authAPI } from '@/lib/api';

type FormData = {
  email: string;
  password: string;
  display_name?: string;
};

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      if (isLogin) {
        // 登录
        const response = await authAPI.login({
          email: data.email,
          password: data.password
        });
        
        localStorage.setItem('token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('登录成功');
        router.push('/');
      } else {
        // 注册
        if (!data.display_name) {
          toast.error('请输入显示名称');
          return;
        }
        
        const response = await authAPI.register({
          email: data.email,
          password: data.password,
          display_name: data.display_name
        });
        
        localStorage.setItem('token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        toast.success('注册成功');
        router.push('/');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || '操作失败，请重试');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h1 className="text-center text-3xl font-extrabold text-gray-900">Everyday</h1>
          <h2 className="mt-6 text-center text-2xl font-bold text-gray-900">
            {isLogin ? '登录账户' : '创建新账户'}
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">邮箱</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="邮箱地址"
                {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">请输入有效的邮箱地址</p>}
            </div>
            
            {!isLogin && (
              <div>
                <label htmlFor="display_name" className="sr-only">显示名称</label>
                <input
                  id="display_name"
                  type="text"
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="显示名称"
                  {...register('display_name', { required: !isLogin })}
                />
                {errors.display_name && <p className="text-red-500 text-xs mt-1">请输入显示名称</p>}
              </div>
            )}
            
            <div>
              <label htmlFor="password" className="sr-only">密码</label>
              <input
                id="password"
                type="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="密码"
                {...register('password', { required: true, minLength: 6 })}
              />
              {errors.password && <p className="text-red-500 text-xs mt-1">密码至少需要6个字符</p>}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {isLogin ? '登录' : '注册'}
            </button>
          </div>
          
          <div className="text-center">
            <button
              type="button"
              className="text-sm text-indigo-600 hover:text-indigo-500"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? '没有账户？创建新账户' : '已有账户？登录'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}