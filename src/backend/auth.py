
from flask import Blueprint, request, jsonify
from flask_bcrypt import Bcrypt
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)
from email_validator import validate_email, EmailNotValidError
from sqlalchemy.exc import IntegrityError, SQLAlchemyError

from models import db, User

auth_bp = Blueprint("auth", __name__, url_prefix="/api/users")
bcrypt = Bcrypt()


# EMAIL VALIDATION
def is_valid_email(email):
    try:
        valid = validate_email(email, check_deliverability=False)
        return valid.normalized
    except EmailNotValidError:
        return None


# PASSWORD VALIDATION
def is_strong_password(password):
    if len(password) < 8:
        return False

    if not any(c.isupper() for c in password):
        return False

    if not any(c.islower() for c in password):
        return False

    if not any(c.isdigit() for c in password):
        return False

    if not any(not c.isalnum() for c in password):
        return False

    return True


# USER REGISTRATION
@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    password = data.get("password") or ""
    phone = (data.get("phone") or "").strip() or None

    # Required field validation
    if not name or not email or not password:
        return jsonify({
            "message": "Name, email and password are required"
        }), 400

    # Name validation
    if len(name) > 100:
        return jsonify({
            "message": "Name must not exceed 100 characters"
        }), 400

    # Email validation
    email = is_valid_email(email)

    if not email:
        return jsonify({
            "message": "Please enter a valid email address"
        }), 400

    # Password validation
    if not is_strong_password(password):
        return jsonify({
            "message": (
                "Password must contain at least 8 characters, "
                "one uppercase letter, one lowercase letter, "
                "one number and one special character"
            )
        }), 400

    # Phone validation
    if phone:
        if not phone.isdigit() or len(phone) != 10:
            return jsonify({
                "message": "Phone number must contain exactly 10 digits"
            }), 400

        if User.query.filter_by(phone=phone).first():
            return jsonify({
                "message": "Phone number already registered"
            }), 409

    # Duplicate email check
    if User.query.filter_by(email=email).first():
        return jsonify({
            "message": "Email already registered"
        }), 409

    try:
        user = User(
            name=name,
            email=email,
            phone=phone,
            password_hash=bcrypt.generate_password_hash(
                password
            ).decode("utf-8")
        )

        db.session.add(user)
        db.session.commit()

        return jsonify({
            "message": "Registered successfully",
            "user": user.to_dict()
        }), 201

    except IntegrityError:
        db.session.rollback()

        return jsonify({
            "message": "Email or phone number already registered"
        }), 409

    except SQLAlchemyError:
        db.session.rollback()

        return jsonify({
            "message": "Database error occurred"
        }), 500


# USER LOGIN
@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    user = User.query.filter_by(email=email).first()

    if not user or not bcrypt.check_password_hash(
        user.password_hash, password
    ):
        return jsonify({
            "message": "Invalid email or password"
        }), 401

    token = create_access_token(
        identity=str(user.id)
    )

    return jsonify({
        "message": "Login successful",
        "token": token,
        "name": user.name,
        "user": user.to_dict(),
        "welcome_message": f"Welcome {user.name}! 👋"
    }), 200


# GET LOGGED-IN USER DETAILS
@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def me():

    user = db.session.get(
        User,
        int(get_jwt_identity())
    )

    if not user:
        return jsonify({
            "message": "User not found"
        }), 404

    return jsonify({
        "user": user.to_dict()
    }), 200
