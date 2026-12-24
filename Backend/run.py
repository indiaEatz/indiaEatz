
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from models import db

# Authentication
from apps.auth_common import auth_bp, bcrypt
import apps.login
import apps.registeration

# Product API
from apps.products.product import product_bp

# Categories API
from Backend.apps.categories.category_routes import category_bp

# Cart API
from Backend.apps.cart.cart_routes import cart_bp
from Backend.apps.cart.cart_model import Cart, CartItem

# Order API
from Backend.apps.orders.order_routes import order_bp
from Backend.apps.orders.order_model import create_order_tables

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
app.register_blueprint(product_bp)
app.register_blueprint(category_bp, url_prefix="/api/categories")
app.register_blueprint(cart_bp)
app.register_blueprint(order_bp, url_prefix="/api/orders")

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
    create_order_tables()

# Run Flask server
if __name__ == "__main__":
    app.run(debug=True)
