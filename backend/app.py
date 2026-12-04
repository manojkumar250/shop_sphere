from flask import Flask, jsonify, request
from flask_cors import CORS
from config import Config
from services.catalog import get_products, get_product

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": [Config.FRONTEND_ORIGIN, "http://127.0.0.1:5173"]}})

@app.get("/")
def home():
    return jsonify({
        "name": "ShopSphere API",
        "status": "running",
        "message": "Welcome to ShopSphere"
    })

@app.get("/api/health")
def health():
    return jsonify({"success": True, "message": "Backend is healthy"})

@app.get("/api/products")
def products():
    category = request.args.get("category")
    search = request.args.get("search", "").strip()
    items = get_products(category=category, search=search)
    return jsonify({"success": True, "count": len(items), "data": items})

@app.get("/api/products/<int:product_id>")
def product_detail(product_id):
    item = get_product(product_id)
    if not item:
        return jsonify({"success": False, "message": "Product not found"}), 404
    return jsonify({"success": True, "data": item})

@app.errorhandler(404)
def not_found(_error):
    return jsonify({"success": False, "message": "Route not found"}), 404

@app.errorhandler(500)
def server_error(_error):
    return jsonify({"success": False, "message": "Internal server error"}), 500

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=Config.PORT, debug=True)
