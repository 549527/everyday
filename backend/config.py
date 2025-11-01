import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev_secret_key_replace_in_production')
    SQLALCHEMY_DATABASE_URI = os.environ.get('SQLALCHEMY_DATABASE_URI', 'sqlite:///./everyday.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY', SECRET_KEY)
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
    TIMEZONE = os.environ.get('TIMEZONE', 'Asia/Taipei')
    
    # DashScope AI API
    DASHSCOPE_API_KEY = os.environ.get('DASHSCOPE_API_KEY', '')
    
    # Aliyun OSS
    OSS_ENDPOINT = os.environ.get('OSS_ENDPOINT', '')
    OSS_BUCKET = os.environ.get('OSS_BUCKET', '')
    OSS_ACCESS_KEY_ID = os.environ.get('OSS_ACCESS_KEY_ID', '')
    OSS_ACCESS_KEY_SECRET = os.environ.get('OSS_ACCESS_KEY_SECRET', '')