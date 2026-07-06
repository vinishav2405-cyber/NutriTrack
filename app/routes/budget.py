from flask import Blueprint, render_template

budget_bp = Blueprint('budget', __name__)

@budget_bp.route('/')
def index():
    return render_template('budget.html', active_page='budget')
