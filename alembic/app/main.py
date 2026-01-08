from fastapi import FastAPI
from app.routes.ingest import router as ingest_router
from app.routes.frontend import router as frontend_router

app = FastAPI(title="Smart Parking Enforcement Backend")

app.include_router(ingest_router, prefix="/ingest", tags=["Ingestion"])
app.include_router(frontend_router, tags=["Frontend"])