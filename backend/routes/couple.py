from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models.couple import Couple
from ..models.user import User

couple_bp = Blueprint('couple', __name__, url_prefix='/couple')

@couple_bp.route('', methods=['POST'])
@jwt_required()
def create_couple():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data or not data.get('partner_email'):
        return jsonify({'message': 'Missing partner email'}), 400
    
    partner = User.query.filter_by(email=data['partner_email']).first()
    
    if not partner:
        return jsonify({'message': 'Partner not found'}), 404
    
    if partner.id == user_id:
        return jsonify({'message': 'Cannot create couple with yourself'}), 400
    
    # Check if couple already exists
    existing_couple = Couple.query.filter(
        ((Couple.user_a_id == user_id) & (Couple.user_b_id == partner.id)) |
        ((Couple.user_a_id == partner.id) & (Couple.user_b_id == user_id))
    ).first()
    
    if existing_couple:
        return jsonify({'message': 'Couple already exists', 'couple': existing_couple.to_dict()}), 409
    
    couple = Couple(
        user_a_id=user_id,
        user_b_id=partner.id,
        status='pending'
    )
    
    db.session.add(couple)
    db.session.commit()
    
    return jsonify(couple.to_dict()), 201

@couple_bp.route('/<int:couple_id>/accept', methods=['PUT'])
@jwt_required()
def accept_couple(couple_id):
    user_id = get_jwt_identity()
    
    couple = Couple.query.get(couple_id)
    
    if not couple:
        return jsonify({'message': 'Couple not found'}), 404
    
    if couple.user_b_id != user_id:
        return jsonify({'message': 'Unauthorized access'}), 403
    
    couple.status = 'active'
    db.session.commit()
    
    return jsonify(couple.to_dict()), 200

@couple_bp.route('', methods=['GET'])
@jwt_required()
def get_couples():
    user_id = get_jwt_identity()
    
    couples = Couple.query.filter(
        (Couple.user_a_id == user_id) | (Couple.user_b_id == user_id)
    ).all()
    
    return jsonify([couple.to_dict() for couple in couples]), 200