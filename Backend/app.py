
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


# Categories API import
from app.categories.category_routes import category_bp

#Cart API import
from app.cart.cart_routes import cart_bp
from app.cart.cart_model import Cart, CartItem

# Create Flask application
app = Flask(__name__)

# Load configuration
app.config.from_object(Config)

<<<<<<< HEAD

=======
>>>>>>> API's-by-samiksha
# Initialize extensions
CORS(app)
db.init_app(app)
bcrypt.init_app(app)
<<<<<<< HEAD
jwt = JWTManager(app)


# Register Blueprints
app.register_blueprint(auth_bp)

app.register_blueprint(
    category_bp,
    url_prefix="/api/categories"
)

app.register_blueprint(cart_bp)


# Home route
=======
JWTManager(app)

# Register Blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(product_bp)


>>>>>>> API's-by-samiksha
@app.route("/")
def home():
    return {
        "success": True,
        "message": "IndiaEatZ Backend is Running Successfully!"
    }
<<<<<<< HEAD
=======


# Create database tables
with app.app_context():
    db.create_all()

>>>>>>> API's-by-samiksha


# Create database tables
with app.app_context():
    db.create_all()


# Run Flask server
if __name__ == "__main__":
    app.run(debug=True)
