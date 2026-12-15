
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from models import db

# Authentication imports
from apps.auth_common import auth_bp, bcrypt

# Import login and registration routes
import apps.login
import apps.registeration

# Product API import
from apps.products.product import product_bp


app = Flask(__name__)

# Load configuration
app.config.from_object(Config)

# Initialize extensions
CORS(app)
db.init_app(app)
bcrypt.init_app(app)
JWTManager(app)

# Register Blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(product_bp)


@app.route("/")
def home():
    return {
        "message": "IndiaEatZ Backend is Running Successfully!"
    }


# Create database tables
with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(debug=True)
