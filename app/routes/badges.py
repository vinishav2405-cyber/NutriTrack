from flask import Blueprint, render_template

badges_bp = Blueprint('badges', __name__)

@badges_bp.route('/')
def index():
    return render_template('badges.html', active_page='badges')
