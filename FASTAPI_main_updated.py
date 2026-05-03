from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import books

app = FastAPI(
    title="📚 Book Library API",
    description="A beginner-friendly FastAPI project to manage a book library.",
    version="1.0.0"
)

# ✅ CORS — allows the Next.js frontend (port 3000) to talk to FastAPI (port 8000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(books.router, prefix="/books", tags=["Books"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Book Library API! Visit /docs to explore."}
