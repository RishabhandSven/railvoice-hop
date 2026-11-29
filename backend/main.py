from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.router import router

app = FastAPI(title="Railvoice Route Assistant")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(router, prefix="/api")
