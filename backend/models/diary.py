from datetime import datetime
import json
from ..extensions import db

class Diary(db.Model):
    __tablename__ = 'diaries'
    
    id = db.Column(db.Integer, primary_key=True)
    owner_user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    couple_id = db.Column(db.Integer, db.ForeignKey('couples.id'), nullable=True)
    space = db.Column(db.String(20), nullable=False)  # personal, couple
    text = db.Column(db.Text, nullable=False)
    images = db.Column(db.Text, default='[]')  # JSON string of image URLs
    mood_short = db.Column(db.String(100), default='')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    events = db.relationship('Event', backref='diary', lazy='dynamic')
    
    @property
    def images_list(self):
        return json.loads(self.images)
    
    @images_list.setter
    def images_list(self, images):
        self.images = json.dumps(images)
    
    def to_dict(self):
        return {
            'id': self.id,
            'owner_user_id': self.owner_user_id,
            'couple_id': self.couple_id,
            'space': self.space,
            'text': self.text,
            'images': self.images_list,
            'mood_short': self.mood_short,
            'created_at': self.created_at.isoformat()
        }