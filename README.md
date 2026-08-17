# AWS example app

A minimal frontend + backend so you can practice connecting them, then later deploy to AWS.

## Run it locally first

**1. Start the backend**
```
cd backend
npm install
node server.js
```
You should see: `Backend server running on http://localhost:3000`

**2. Open the frontend**
Just open `frontend/index.html` directly in your browser (double-click it, or right-click → Open with browser).

Type a message and hit Send — it should appear in the list. That confirms the frontend is successfully talking to the backend.

## What each part does

- `backend/server.js` — a tiny Express API with two routes: `GET /api/messages` and `POST /api/messages`.
- `frontend/index.html`, `style.css`, `script.js` — plain HTML/CSS/JS, no build step needed. `script.js` is what calls the backend.

## When you're ready to deploy to AWS

1. Upload the `frontend/` files (as-is, no build needed) to an S3 bucket with static website hosting enabled.
2. Copy the `backend/` folder onto an EC2 instance, run `npm install` and `node server.js` (or use PM2 to keep it running).
3. Open your EC2 instance's security group and allow inbound traffic on port 3000.
4. In `frontend/script.js`, change the `API_URL` constant from `localhost:3000` to your EC2 instance's public IP or domain.
5. Re-upload the updated frontend files to S3.
