
from flask import Blueprint, request, jsonify
from models import db

from app.categories.category_services import (
    get_all_categories,
    get_category_by_id,
    create_category
)

category_bp = Blueprint("category", __name__)


# GET: Fetch all categories
@category_bp.route("/", methods=["GET"])
def get_categories():

    categories = get_all_categories()

    return jsonify({
        "success": True,
        "data": categories
    }), 200


# GET: Fetch category by ID
@category_bp.route("/<int:category_id>", methods=["GET"])
def get_category(category_id):

    category = get_category_by_id(category_id)

    if category is None:
        return jsonify({
            "success": False,
            "message": "Category not found"
        }), 404

    return jsonify({
        "success": True,
        "data": category
    }), 200


# POST: Add new category
@category_bp.route("/", methods=["POST"])
def add_category():

    data = request.get_json()

    if not data or not data.get("name"):
        return jsonify({
            "success": False,
            "message": "Category name is required"
        }), 400

    try:
        category = create_category(data)

        return jsonify({
            "success": True,
            "message": "Category created successfully",
            "data": category
        }), 201

    except Exception as e:
from flask import Blueprint, request, jsonify
from models import db

from app.categories.category_services import (
    get_all_categories,
    get_category_by_id,
    create_category
)

category_bp = Blueprint("category", __name__)


# GET: Fetch all categories
@category_bp.route("/", methods=["GET"])
def get_categories():

    try:
        categories = get_all_categories()

        return jsonify({
            "success": True,
            "data": categories
        }), 200

    except Exception:
        return jsonify({
            "success": False,
            "message": "Failed to fetch categories"
        }), 500


# GET: Fetch category by ID
@category_bp.route("/<int:category_id>", methods=["GET"])
def get_category(category_id):

    try:
        category = get_category_by_id(category_id)

        if category is None:
            return jsonify({
                "success": False,
                "message": "Category not found"
            }), 404

        return jsonify({
            "success": True,
            "data": category
        }), 200

    except Exception:
        return jsonify({
            "success": False,
            "message": "Failed to fetch category"
        }), 500


# POST: Add new category
@category_bp.route("/", methods=["POST"])
def add_category():

    data = request.get_json(silent=True)

    # Validate category name
    if not data or not isinstance(data, dict):
        return jsonify({
            "success": False,
            "message": "Valid JSON data is required"
        }), 400

    name = data.get("name")

    if not isinstance(name, str) or not name.strip():
        return jsonify({
            "success": False,
            "message": "Category name is required"
        }), 400

    try:
        category = create_category(data)

        # Check duplicate category
        if not category["success"]:
            return jsonify(category), 409

        return jsonify({
            "success": True,
            "message": "Category created successfully",
            "data": category
        }), 201

    except Exception:
        db.session.rollback()

        return jsonify({
            "success": False,
            "message": "Failed to create category"
        }), 500

        db.session.rollback()

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500
