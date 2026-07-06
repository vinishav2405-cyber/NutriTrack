from app import db

class Badge(db.Model):
    __tablename__ = 'badges'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255))
    xp_reward = db.Column(db.Integer, default=0)

    def __repr__(self):
        return f'<Badge {self.name}>'
