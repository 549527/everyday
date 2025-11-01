from datetime import datetime
from ..extensions import db

class Event(db.Model):
    __tablename__ = 'events'
    
    id = db.Column(db.Integer, primary_key=True)
    diary_id = db.Column(db.Integer, db.ForeignKey('diaries.id'), nullable=False)
    title = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(100), nullable=True)
    start_date = db.Column(db.DateTime, nullable=True)
    type = db.Column(db.String(50), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    remind_status = db.Column(db.String(20), default='pending')  # pending, scheduled, sent
    
    def to_dict(self):
        return {
            'id': self.id,
            'diary_id': self.diary_id,
            'title': self.title,
            'location': self.location,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'type': self.type,
            'created_at': self.created_at.isoformat(),
            'remind_status': self.remind_status
        }