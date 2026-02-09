# Local Run Guide

## Backend
```bash
cd backend
npm install
npm start
```

## Frontend
直接用浏览器打开 `frontend/index.html`。

## Agent
```bash
cd agent
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```
