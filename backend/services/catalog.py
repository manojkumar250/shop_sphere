from supabase import create_client
from config import Config

DEMO_PRODUCTS = [
    {"id": 1, "name": "Studio Wireless Headphones", "description": "Comfortable wireless headphones for music, study and everyday listening.", "price": 2499, "category": "Electronics", "image_url": "https://images.unsplash.com/photo-150.example", "stock": 24, "rating": 4.7},
    {"id": 2, "name": "Minimal Smart Watch", "description": "A clean everyday smartwatch concept with activity and notification features.", "price": 3999, "category": "Electronics", "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30", "stock": 18, "rating": 4.5},
    {"id": 3, "name": "Everyday Sneakers", "description": "Versatile casual sneakers designed for everyday outfits.", "price": 1999, "category": "Fashion", "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff", "stock": 32, "rating": 4.6},
    {"id": 4, "name": "Classic Backpack", "description": "A practical backpack for commuting, college and travel.", "price": 1499, "category": "Fashion", "image_url": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62", "stock": 15, "rating": 4.4},
    {"id": 5, "name": "Ceramic Desk Lamp", "description": "A warm, modern desk lamp for a comfortable workspace.", "price": 1799, "category": "Home", "image_url": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c", "stock": 11, "rating": 4.3},
    {"id": 6, "name": "Daily Skincare Set", "description": "A simple skincare gift set for a daily self-care routine.", "price": 1299, "category": "Beauty", "image_url": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b", "stock": 20, "rating": 4.5},
]

def _supabase_client():
    if not Config.SUPABASE_URL or not Config.SUPABASE_SERVICE_ROLE_KEY:
        return None
    try:
        return create_client(Config.SUPABASE_URL, Config.SUPABASE_SERVICE_ROLE_KEY)
    except Exception:
        return None

def get_products(category=None, search=""):
    client = _supabase_client()
    if client:
        try:
            query = client.table("products").select("*").eq("is_active", True)
            if category and category != "All":
                query = query.eq("category", category)
            if search:
                query = query.ilike("name", f"%{search}%")
            result = query.order("created_at", desc=True).execute()
            return result.data or []
        except Exception:
            pass

    items = DEMO_PRODUCTS
    if category and category != "All":
        items = [p for p in items if p["category"] == category]
    if search:
        term = search.lower()
        items = [p for p in items if term in p["name"].lower() or term in p["description"].lower()]
    return items

def get_product(product_id):
    for product in get_products():
        if int(product.get("id", -1)) == product_id:
            return product
    return None
