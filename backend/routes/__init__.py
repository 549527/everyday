from flask import Blueprint

api_bp = Blueprint('api', __name__, url_prefix='/api')

from .auth import auth_bp
from .diary import diary_bp
from .ai import ai_bp
from .couple import couple_bp

api_bp.register_blueprint(auth_bp)
api_bp.register_blueprint(diary_bp)
api_bp.register_blueprint(ai_bp)
api_bp.register_blueprint(couple_bp)