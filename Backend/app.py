from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config
from models import db
from auth import auth_bp, bcrypt

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)  # lets your React app call the API
db.init_app(app)
bcrypt.init_app(app)
JWTManager(app)
app.register_blueprint(auth_bp)
@app.route("/")
def home():
    # Data base connection
    return {
        "message": "IndiaEatZ Backend is Running Successfully!"
    }
with app.app_context():
    db.create_all() 
    # fine for development; use Flask-Migrate later

if __name__ == "__main__":
    app.run(debug=True)