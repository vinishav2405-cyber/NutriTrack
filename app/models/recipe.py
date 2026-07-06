from app import db

class Recipe(db.Model):
    __tablename__ = 'recipes'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    cook_time = db.Column(db.Integer) # in minutes
    calories = db.Column(db.Float)
    protein = db.Column(db.Float)
    iron = db.Column(db.Float)
    diet_type = db.Column(db.String(50)) # e.g. Vegetarian, Non-Vegetarian

    def __repr__(self):
        return f'<Recipe {self.title}>'
