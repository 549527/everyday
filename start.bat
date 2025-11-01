@echo off
echo 正在启动Everyday应用...

:: 创建虚拟环境目录(如果不存在)
if not exist "backend\venv" (
    echo 创建后端虚拟环境...
    cd backend
    python -m venv venv
    call venv\Scripts\activate
    pip install -r requirements.txt
    cd ..
) else (
    echo 后端虚拟环境已存在
)

:: 启动后端
start cmd /k "cd backend && call venv\Scripts\activate && python app.py"

:: 安装前端依赖(如果不存在)
if not exist "frontend\node_modules" (
    echo 安装前端依赖...
    cd frontend
    npm install
    cd ..
) else (
    echo 前端依赖已存在
)

:: 启动前端
start cmd /k "cd frontend && npm run dev"

echo Everyday应用启动成功!
echo 后端API: http://localhost:5000
echo 前端页面: http://localhost:3000

pause