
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
# from app.category_routes import category_bp
from apps.categories.category_routes import category_bp

# Cart API
from apps.cart.cart_routes import cart_bp
from apps.cart.cart_model import Cart, CartItem

# Orders API
from apps.orders.order_routes import order_bp
from apps.orders.order_model import create_order_tables


app = Flask(__name__)

# Configuration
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

# Database tables
with app.app_context():
    db.create_all()
    create_order_tables()

# Run application
if __name__ == "__main__":
    app.run(debug=True)
