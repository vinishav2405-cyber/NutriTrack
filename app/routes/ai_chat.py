from flask import Blueprint, render_template, request, jsonify

ai_chat_bp = Blueprint('ai_chat', __name__)

@ai_chat_bp.route('/')
def index():
    return render_template('ai_chat.html', active_page='ai_chat')
