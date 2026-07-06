from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
from config import Config

db = SQLAlchemy()
migrate = Migrate()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app)

    # Register blueprints (to be configured in subsequent steps)
    from app.routes.dashboard import dashboard_bp
    from app.routes.recipes import recipes_bp
    from app.routes.inventory import inventory_bp
    from app.routes.budget import budget_bp
    from app.routes.badges import badges_bp
    from app.routes.week import week_bp
    from app.routes.ai_chat import ai_chat_bp
    from app.api.routes import api_bp

    app.register_blueprint(dashboard_bp, url_prefix='/dashboard')
    app.register_blueprint(recipes_bp, url_prefix='/recipes')
    app.register_blueprint(inventory_bp, url_prefix='/inventory')
    app.register_blueprint(budget_bp, url_prefix='/budget')
    app.register_blueprint(badges_bp, url_prefix='/badges')
    app.register_blueprint(week_bp, url_prefix='/week')
    app.register_blueprint(ai_chat_bp, url_prefix='/ai_chat')
    app.register_blueprint(api_bp, url_prefix='/api')

    return app
