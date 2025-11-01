from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models.diary import Diary
from ..models.user import User

diary_bp = Blueprint('diary', __name__, url_prefix='/diary')

@diary_bp.route('', methods=['POST'])
@jwt_required()
def create_diary():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data or not data.get('text'):
        return jsonify({'message': 'Missing required fields'}), 400
    
    space = data.get('space', 'personal')
    images = data.get('images', [])
    couple_id = data.get('couple_id')
    
    diary = Diary(
        owner_user_id=user_id,
        couple_id=couple_id,
        space=space,
        text=data['text'],
        mood_short=""
    )
    diary.images_list = images
    
    db.session.add(diary)
    db.session.commit()
    
    return jsonify(diary.to_dict()), 201

@diary_bp.route('', methods=['GET'])
@jwt_required()
def get_diaries():
    user_id = get_jwt_identity()
    space = request.args.get('space', 'personal')
    
    query = Diary.query.filter_by(owner_user_id=user_id, space=space)
    
    # Add pagination
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    pagination = query.order_by(Diary.created_at.desc()).paginate(page=page, per_page=per_page)
    
    diaries = [diary.to_dict() for diary in pagination.items]
    
    return jsonify({
        'diaries': diaries,
        'total': pagination.total,
        'pages': pagination.pages,
        'current_page': page
    }), 200

@diary_bp.route('/<int:diary_id>', methods=['GET'])
@jwt_required()
def get_diary(diary_id):
    user_id = get_jwt_identity()
    
    diary = Diary.query.get(diary_id)
    
    if not diary:
        return jsonify({'message': 'Diary not found'}), 404
    
    if diary.owner_user_id != user_id:
        return jsonify({'message': 'Unauthorized access'}), 403
    
    return jsonify(diary.to_dict()), 200

@diary_bp.route('/<int:diary_id>', methods=['PUT'])
@jwt_required()
def update_diary(diary_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    
    diary = Diary.query.get(diary_id)
    
    if not diary:
        return jsonify({'message': 'Diary not found'}), 404
    
    if diary.owner_user_id != user_id:
        return jsonify({'message': 'Unauthorized access'}), 403
    
    if 'text' in data:
        diary.text = data['text']
    
    if 'images' in data:
        diary.images_list = data['images']
    
    if 'space' in data:
        diary.space = data['space']
    
    if 'couple_id' in data:
        diary.couple_id = data['couple_id']
    
    db.session.commit()
    
    return jsonify(diary.to_dict()), 200

@diary_bp.route('/<int:diary_id>', methods=['DELETE'])
@jwt_required()
def delete_diary(diary_id):
    user_id = get_jwt_identity()
    
    diary = Diary.query.get(diary_id)
    
    if not diary:
        return jsonify({'message': 'Diary not found'}), 404
    
    if diary.owner_user_id != user_id:
        return jsonify({'message': 'Unauthorized access'}), 403
    
    db.session.delete(diary)
    db.session.commit()
    
    return jsonify({'message': 'Diary deleted successfully'}), 200