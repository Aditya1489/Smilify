from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, RedirectResponse
import os
import sys
from typing import List
import json
from sqlalchemy.orm import Session

from services.gemini_service import analyze_dental_images
from services.pdf_service import generate_dental_report
from services.odf_service import generate_odf_report
from services.gcs_service import upload_to_gcs, generate_signed_url
from database import init_db, get_db, PatientAnalysis
from dotenv import load_dotenv

# Print file path for debugging
print(f"--- STARTING BACKEND FROM: {os.path.abspath(__file__)} ---")

# Forced load of .env
env_path = os.path.join(os.path.dirname(__file__), '.env')
print(f"Loading .env from: {env_path}")
load_dotenv(dotenv_path=env_path, override=True)

# Initialize Database
try:
    init_db()
    print("Database initialized successfully.")
except Exception as e:
    print(f"WARNING: Database initialization failed: {str(e)}")
    print("Continuing without database persistence...")

app = FastAPI()

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze")
async def analyze(
    name: str = Form(...),
    age: str = Form(...),
    gender: str = Form(...),
    contact: str = Form(...),
    images: List[UploadFile] = File(...),
    db: Session = Depends(get_db)
):
    print(f"\n[REQUEST] Received for patient: {name}")
    try:
        # 1. Analyze images with Gemini
        image_data = []
        for img in images:
            content = await img.read()
            image_data.append({"content": content, "mime_type": img.content_type})
        
        print("-> Step 1: Sending to Gemini API...")
        analysis = await analyze_dental_images(image_data)
        print("-> Step 1: DONE")
        
        # 2. Generate Reports
        patient_info = {
            "name": name,
            "age": age,
            "gender": gender,
            "contact": contact
        }
        
        print("-> Step 2: Saving temporary images...")
        temp_image_paths = []
        for i, img in enumerate(image_data):
            path = f"temp_img_{i}.png"
            with open(path, "wb") as f:
                f.write(img["content"])
            temp_image_paths.append(path)
        
        print("-> Step 3: Generating PDF and ODF...")
        pdf_path = generate_dental_report(patient_info, analysis, temp_image_paths)
        odf_path = generate_odf_report(patient_info, analysis, temp_image_paths)
        print(f"-> Step 3: DONE (PDF: {pdf_path}, ODF: {odf_path})")
        
        # 4. Upload to GCS
        print("-> Step 4: Uploading to GCS...")
        pdf_gcs_url = upload_to_gcs(pdf_path, os.path.basename(pdf_path))
        odf_gcs_url = upload_to_gcs(odf_path, os.path.basename(odf_path))
        
        # 5. Save to Database
        print("-> Step 5: Saving to Database...")
        try:
            db_record = PatientAnalysis(
                name=name,
                age=age,
                gender=gender,
                contact=contact,
                clinical_diagnosis=analysis.get("clinical_diagnosis"),
                recommended_treatment=analysis.get("recommended_treatment"),
                summary_of_problems=analysis.get("summary_of_problems"),
                report_path_pdf=pdf_gcs_url or pdf_path,
                report_path_odt=odf_gcs_url or odf_path
            )
            db.add(db_record)
            db.commit()
            print("-> Step 5: DONE (Recorded in DB)")
        except Exception as db_err:
            print(f"WARNING: Database save failed: {str(db_err)}")
        
        # Clean up local reports after upload if desired, or keep them
        # os.remove(pdf_path)
        # os.remove(odf_path)
        
        return {
            "report_url": pdf_gcs_url if pdf_gcs_url else f"/download-report?path={pdf_path}",
            "odf_report_url": odf_gcs_url if odf_gcs_url else f"/download-report?path={odf_path}",
            "analysis": analysis
        }
    except Exception as e:
        import traceback
        print("\n!!! ERROR IN /analyze !!!")
        traceback.print_exc()
        error_msg = str(e)
        if "API key not valid" in error_msg or "INVALID_ARGUMENT" in error_msg:
            raise HTTPException(status_code=401, detail="The API Key you provided is invalid. Please check Google AI Studio.")
        raise HTTPException(status_code=500, detail=error_msg)

@app.get("/download-report")
async def download_report(path: str):
    # Handle GCS paths if they store the full URL in DB
    if path.startswith("http"):
        # If it's already a signed URL or public URL, just redirect
        return RedirectResponse(path)
        
    # If it's a local path or filename, check if we need to get from GCS
    if not os.path.exists(path):
        # Maybe it's a filename in GCS? Try to generate a signed URL
        filename = os.path.basename(path)
        signed_url = generate_signed_url(filename)
        if signed_url:
            return RedirectResponse(signed_url)
        raise HTTPException(status_code=404, detail="File not found locally or in GCS")
        
    # If it exists locally, serve it
    filename = "Dental_Report.pdf" if path.endswith(".pdf") else "Dental_Report.odt"
    media_type = "application/pdf" if path.endswith(".pdf") else "application/vnd.oasis.opendocument.text"
    return FileResponse(path, media_type=media_type, filename=filename)

if __name__ == "__main__":
    import uvicorn
    # Use reload=True and log_level info
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
