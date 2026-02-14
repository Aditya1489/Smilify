from odf.opendocument import OpenDocumentText
from odf.style import Style, TextProperties, ParagraphProperties
from odf.text import H, P, Span
from odf.draw import Frame, Image
import os
from datetime import datetime

def generate_odf_report(patient_info, analysis, image_paths):
    doc = OpenDocumentText()

    # Define Styles
    s = doc.styles
    h1_style = Style(name="MyHeader", family="paragraph")
    h1_style.addElement(TextProperties(fontsize="18pt", fontweight="bold", color="#2a9d8f"))
    doc.automaticstyles.addElement(h1_style)

    h2_style = Style(name="MySubHeader", family="paragraph")
    h2_style.addElement(TextProperties(fontsize="14pt", fontweight="bold"))
    h2_style.addElement(ParagraphProperties(backgroundcolor="#e9f5f3"))
    doc.automaticstyles.addElement(h2_style)

    # Header
    doc.text.addElement(H(outlinelevel=1, stylename=h1_style, text="Smileyfy Dentist"))
    doc.text.addElement(P(text="Dental Examination Report"))
    doc.text.addElement(P(text=f"Date: {datetime.now().strftime('%Y-%m-%d')}"))
    doc.text.addElement(P(text=""))

    # Patient Details
    doc.text.addElement(H(outlinelevel=2, stylename=h2_style, text="Patient Information"))
    doc.text.addElement(P(text=f"Name: {patient_info['name']}"))
    doc.text.addElement(P(text=f"Age: {patient_info['age']}"))
    doc.text.addElement(P(text=f"Gender: {patient_info['gender']}"))
    doc.text.addElement(P(text=f"Contact: {patient_info['contact']}"))
    doc.text.addElement(P(text=""))

    # Sections
    sections = [
        ("Summary of Problems", "summary_of_problems"),
        ("Clinical Diagnosis", "clinical_diagnosis"),
        ("Recommended Treatment Plan", "recommended_treatment")
    ]

    for title, key in sections:
        doc.text.addElement(H(outlinelevel=2, stylename=h2_style, text=title))
        content = analysis.get(key, "N/A")
        doc.text.addElement(P(text=content))
        doc.text.addElement(P(text=""))

    # Medical Disclaimer
    disclaimer_header = Style(name="DisclaimerHeader", family="paragraph")
    disclaimer_header.addElement(TextProperties(color="#c80000", fontweight="bold"))
    doc.automaticstyles.addElement(disclaimer_header)
    
    doc.text.addElement(P(stylename=disclaimer_header, text="MEDICAL DISCLAIMER"))
    doc.text.addElement(P(text="Before proceeding with any treatment or action based on this report, please consult our Smileyfy Dentist doctors for a physical examination. This AI-generated report is for information purposes and requires professional clinical validation."))
    doc.text.addElement(P(text=""))
    doc.text.addElement(P(text="For more information or to book an appointment, please contact: +91 82083 83072"))

    # Signature
    doc.text.addElement(P(text=""))
    doc.text.addElement(P(text="Dentist Signature: _______________________"))

    # Save the file
    report_name = f"reports/report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.odt"
    os.makedirs("reports", exist_ok=True)
    doc.save(report_name)
    return report_name
