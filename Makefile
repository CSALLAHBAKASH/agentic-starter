.PHONY: up backend frontend

up:
	(cd backend && uv run uvicorn app.main:app --reload) & (cd frontend && npm run dev) & wait

down:
	-fuser -k 8000/tcp 3000/tcp 2>/dev/null || true

backend:
	cd backend && uv run uvicorn app.main:app --reload

frontend:
	cd frontend && npm run dev


# gh repo create agentic-starter --public --add-readme
# rm -rf backend/.git frontend/.git
# git rm --cached -f backend 2>/dev/null || true

# git config --global user.email "csallahbakash@gmail.com"
# git config --global user.name "csallahbakash"

# git remote add origin https://github.com/CSALLAHBAKASH/agentic-starter
# git remote set-url origin https://github.com/CSALLAHBAKASH/agentic-starter
# git config pull.rebase false


# git rm --cached backend/.env
# git add . && git commit -m "make file update"
