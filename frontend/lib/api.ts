import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://127.0.0.1:5000';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器，添加token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器，处理错误
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // 未授权，清除token并跳转到登录页
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// 认证相关API
export const authAPI = {
  register: (data: { email: string; password: string; display_name: string }) => 
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) => 
    api.post('/auth/login', data),
  getCurrentUser: () => 
    api.get('/auth/me'),
};

// 日记相关API
export const diaryAPI = {
  createDiary: (data: { text: string; images: string[]; space: string; couple_id?: number }) => 
    api.post('/diary', data),
  getDiaries: (params: { space: string; page?: number; per_page?: number }) => 
    api.get('/diary', { params }),
  getDiary: (id: number) => 
    api.get(`/diary/${id}`),
  updateDiary: (id: number, data: { text?: string; images?: string[]; space?: string }) => 
    api.put(`/diary/${id}`, data),
  deleteDiary: (id: number) => 
    api.delete(`/diary/${id}`),
};

// 情侣空间API
export const coupleAPI = {
  createCouple: (data: { partner_email: string }) => 
    api.post('/couple', data),
  acceptCouple: (id: number) => 
    api.put(`/couple/${id}/accept`),
  getCouples: () => 
    api.get('/couple'),
};

// AI相关API
export const aiAPI = {
  generateMood: (data: { text: string }) => 
    api.post('/ai/mood', data),
  extractEvent: (data: { text: string }) => 
    api.post('/ai/extract_event', data),
};