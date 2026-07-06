from flask import Blueprint, render_template

week_bp = Blueprint('week', __name__)

@week_bp.route('/')
def index():
    return render_template('week.html', active_page='week')
