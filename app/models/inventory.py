from app import db

class Inventory(db.Model):
    __tablename__ = 'inventory'
    id = db.Column(db.Integer, primary_key=True)
    item_name = db.Column(db.String(100), nullable=False)
    quantity = db.Column(db.Float, default=0.0)
    unit = db.Column(db.String(20), nullable=False) # e.g. grams, kg, counts
    category = db.Column(db.String(50)) # e.g. vegetables, grains

    def __repr__(self):
        return f'<Inventory {self.item_name}>'
