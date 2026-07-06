from flask import Blueprint, render_template

inventory_bp = Blueprint('inventory', __name__)

@inventory_bp.route('/')
def index():
    return render_template('inventory.html', active_page='inventory')
