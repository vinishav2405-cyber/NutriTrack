from flask import Blueprint, render_template

recipes_bp = Blueprint('recipes', __name__)

@recipes_bp.route('/')
def index():
    return render_template('recipes.html', active_page='recipes')

@recipes_bp.route('/<int:recipe_id>')
def detail(recipe_id):
    return render_template('recipe_detail.html', active_page='recipes', recipe_id=recipe_id)
