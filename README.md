<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/main
A starter full-stack e-commerce application built with:
- React + Vite frontend
- Python Flask REST API
- Supabase PostgreSQL (optional, configured through environment variables)
- Demo product catalog that works locally without Supabase

## Requirements
- Node.js 20+
- Python 3.10+
- VS Code (recommended)

## 1. Run the backend (Windows PowerShell)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

Backend: http://127.0.0.1:5000  
Health check: http://127.0.0.1:5000/api/health  
Products: http://127.0.0.1:5000/api/products

If PowerShell blocks activation, run:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

## 2. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

Open the URL printed by Vite, usually http://localhost:5173.

## 3. Optional Supabase setup

1. Create a project at https://supabase.com.
2. Open SQL Editor and run `database/schema.sql`.
3. Copy your Project URL and anon/public key from Project Settings → API.
4. Add them to `frontend/.env`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Add the same project URL and the service-role key to `backend/.env`:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

Never put the Supabase service-role key in frontend code or commit either secret to GitHub. The included backend uses the service-role key only on the server. If the Supabase variables are absent, the API uses demo products so you can run the project locally.

## Included functionality
- Responsive storefront
- Product search and category filtering
- Product detail modal
- Add/remove items and quantity changes in cart
- Cart subtotal calculation
- Wishlist toggle
- Flask product and health APIs
- Supabase schema for profiles, categories, products, carts, wishlist, addresses, orders, order items, payments and reviews
- Environment templates and setup instructions

## Important capstone notes
This package is a working foundation, not a production commerce deployment. Authentication, admin authorization, verified payment processing, order creation and shipping integrations should be completed and tested before accepting real orders. Do not store card numbers or CVVs. Use a payment provider's hosted checkout / tokenized flow and verify payment signatures on the server.
=======
# shop_sphere
>>>>>>> 7ee2366c19f0a5ebdef236c6706b67e4ba835525
=======
<<<<<<< HEAD
=======
>>>>>>> origin/main
A starter full-stack e-commerce application built with:
- React + Vite frontend
- Python Flask REST API
- Supabase PostgreSQL (optional, configured through environment variables)
- Demo product catalog that works locally without Supabase

## Requirements
- Node.js 20+
- Python 3.10+
- VS Code (recommended)

## 1. Run the backend (Windows PowerShell)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

Backend: http://127.0.0.1:5000  
Health check: http://127.0.0.1:5000/api/health  
Products: http://127.0.0.1:5000/api/products

If PowerShell blocks activation, run:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

## 2. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

Open the URL printed by Vite, usually http://localhost:5173.

## 3. Optional Supabase setup

1. Create a project at https://supabase.com.
2. Open SQL Editor and run `database/schema.sql`.
3. Copy your Project URL and anon/public key from Project Settings → API.
4. Add them to `frontend/.env`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Add the same project URL and the service-role key to `backend/.env`:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

Never put the Supabase service-role key in frontend code or commit either secret to GitHub. The included backend uses the service-role key only on the server. If the Supabase variables are absent, the API uses demo products so you can run the project locally.

## Included functionality
- Responsive storefront
- Product search and category filtering
- Product detail modal
- Add/remove items and quantity changes in cart
- Cart subtotal calculation
- Wishlist toggle
- Flask product and health APIs
- Supabase schema for profiles, categories, products, carts, wishlist, addresses, orders, order items, payments and reviews
- Environment templates and setup instructions

## Important capstone notes
This package is a working foundation, not a production commerce deployment. Authentication, admin authorization, verified payment processing, order creation and shipping integrations should be completed and tested before accepting real orders. Do not store card numbers or CVVs. Use a payment provider's hosted checkout / tokenized flow and verify payment signatures on the server.
=======
# shop_sphere
>>>>>>> 7ee2366c19f0a5ebdef236c6706b67e4ba835525
>>>>>>> 44208555dcdc33a432ff0162006de2d206617e41
