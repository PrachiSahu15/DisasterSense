import os
import shutil

from fastapi import APIRouter, UploadFile, File

from app.services.vision_service import analyze_image

router = APIRouter(
    prefix="/vision",
    tags=["Vision"]
)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/analyze")
async def analyze_and_save(
    file: UploadFile = File(...)
):
    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    ai = analyze_image(file_path)

    return {
        "image_path": file_path,
        "analysis": ai
    }