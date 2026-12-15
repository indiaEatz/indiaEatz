
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from models import db
from auth import auth_bp, bcrypt

# Categories API import
from app.categories.category_routes import category_bp

#Cart API import
from app.cart.cart_routes import cart_bp
from app.cart.cart_model import Cart, CartItem

# Create Flask application
app = Flask(__name__)

# Load configuration
app.config.from_object(Config)


# Initialize extensions
CORS(app)
db.init_app(app)
bcrypt.init_app(app)
jwt = JWTManager(app)


# Register Blueprints
app.register_blueprint(auth_bp)

app.register_blueprint(
    category_bp,
    url_prefix="/api/categories"
)

app.register_blueprint(cart_bp)


# Home route
@app.route("/")
def home():
    return {
        "success": True,
        "message": "IndiaEatZ Backend is Running Successfully!"
    }


# Create database tables
with app.app_context():
    db.create_all()


# Run Flask server
if __name__ == "__main__":
    app.run(debug=True)
