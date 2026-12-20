.PHONY: backend frontend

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
