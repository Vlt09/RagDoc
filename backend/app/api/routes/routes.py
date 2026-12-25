from fastapi import (
    APIRouter,
    UploadFile,
    File,
    Depends
)

from app.models import Collection
from backend import app
from backend.app.business.pdf_process import process_pdf


@app.get("/collections")
async def get_collections() -> list[Collection]:
    return None

@app.post("/collections/{id}/documents")
async def upload_pdf(file: UploadFile = File(...)):

    response = process_pdf(file)

    return {
        "message" : response
    }