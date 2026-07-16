from fastapi import FastAPI

# Model imports
from app.models.bed import *  # noqa: F401
from app.models.patient import *  # noqa: F401
from app.models.user import *  # noqa: F401
from app.models.admission import *  # noqa: F401

# DB imports
from app.database import Base, engine

# Router imports
from app.routes.stats_routes import stats_router
from app.routes.bed_routes import bed_router
from app.routes.patient_routes import patient_router
from app.routes.seed_routes import seed_router
from app.routes.auth_routes import auth_router
from app.routes.admission_routes import admission_router

app = FastAPI()

# Create tables
Base.metadata.create_all(bind=engine)

# CORS (required for frontend access)
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health endpoint (required for deployment health checks)
@app.get("/health")
def health():
    return {"status": "ok"}

# Router registrations
app.include_router(stats_router)
app.include_router(bed_router)
app.include_router(patient_router)
app.include_router(seed_router)
app.include_router(auth_router)
app.include_router(admission_router)
