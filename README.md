# Everyday 应用

Everyday是一个情侣日记应用，允许用户记录日常生活，并与伴侣分享特殊时刻。

## 功能特点

- 用户注册和登录
- 个人日记记录
- 情侣空间共享
- AI情感分析（占位功能）

## 技术栈

- 后端：Flask, SQLAlchemy, JWT
- 前端：Next.js, React, Tailwind CSS
- 数据库：SQLite (开发环境)

## 快速开始

### 环境要求

- Python 3.8+
- Node.js 14+
- npm 6+

### 安装和运行

1. 克隆仓库
2. 配置环境变量
   - 复制 `backend/.env.example` 到 `backend/.env` 并填写必要信息
   - 复制 `frontend/.env.local.example` 到 `frontend/.env.local` 并填写API地址

3. 使用启动脚本
   ```
   start.bat
   ```

或手动启动:

**后端:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

**前端:**
```bash
cd frontend
npm install
npm run dev
```

## 访问应用

- 前端: http://localhost:3000
- 后端API: http://localhost:5000

## 项目结构

```
everyday/
├── backend/               # Flask后端
│   ├── models/            # 数据库模型
│   ├── routes/            # API路由
│   ├── services/          # 业务逻辑
│   ├── app.py             # 应用入口
│   └── requirements.txt   # 依赖列表
│
└── frontend/              # Next.js前端
    ├── app/               # 页面组件
    ├── lib/               # 工具函数
    └── components/        # 可复用组件
```