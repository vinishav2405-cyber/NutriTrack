from app import db
from datetime import datetime

class Budget(db.Model):
    __tablename__ = 'budget'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    weekly_limit = db.Column(db.Float, default=0.0)
    current_spend = db.Column(db.Float, default=0.0)

    def __repr__(self):
        return f'<Budget limit={self.weekly_limit}>'
