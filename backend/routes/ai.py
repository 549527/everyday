from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

ai_bp = Blueprint('ai', __name__, url_prefix='/ai')

@ai_bp.route('/mood', methods=['POST'])
@jwt_required()
def generate_mood():
    # 占位函数，后续接入阿里云百炼API
    data = request.get_json()
    
    # 简单返回空心情
    return jsonify({
        'mood': ''
    }), 200

@ai_bp.route('/extract_event', methods=['POST'])
@jwt_required()
def extract_event():
    # 占位函数，后续接入阿里云百炼API
    data = request.get_json()
    
    # 简单返回abstain决定
    return jsonify({
        'decision': 'abstain'
    }), 200