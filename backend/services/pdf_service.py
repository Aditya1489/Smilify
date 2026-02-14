from fpdf import FPDF
import os
from datetime import datetime

class DentalReport(FPDF):
    def header(self):
        # Logo placeholder (favicon as requested)
        logo_path = "../frontend/public/favicon.png"
        if os.path.exists(logo_path):
            self.image(logo_path, 10, 8, 25)
        
        self.set_font("Arial", "B", 20)
        self.set_text_color(42, 157, 143) # primary color from LaTeX
        self.cell(0, 10, "Smileyfy Dentist", ln=True, align="C")
        
        self.set_font("Arial", "", 12)
        self.set_text_color(38, 70, 83) # accent color
        self.cell(0, 10, "Dental Examination Report", ln=True, align="C")
        
    def footer(self):
        # Position at 1.5 cm from bottom
        self.set_y(-15)
        self.set_font("Arial", "I", 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f"Report Generated on {datetime.now().strftime('%Y-%m-%d %H:%M:%S')} - Page {self.page_no()}", align="C")
        self.ln(4)
        self.cell(0, 10, "Generated via Smileyfy Dentist AI Assistant", align="C")

def generate_dental_report(patient_info, analysis, image_paths):
    pdf = DentalReport()
    pdf.set_auto_page_break(auto=True, margin=20)
    pdf.add_page()
    
    # Patient Information Section
    pdf.set_fill_color(233, 245, 243) # secondary color
    pdf.set_font("Arial", "B", 12)
    pdf.cell(0, 10, "Patient Information", ln=True, fill=True)
    pdf.set_font("Arial", "", 10)
    
    pdf.cell(95, 8, f"Name: {patient_info['name']}")
    pdf.cell(95, 8, f"Age: {patient_info['age']}", ln=True)
    pdf.cell(95, 8, f"Gender: {patient_info['gender']}")
    pdf.cell(95, 8, f"Contact: {patient_info['contact']}", ln=True)
    pdf.ln(5)
    
    # Uploaded Images Section
    pdf.set_font("Arial", "B", 12)
    pdf.cell(0, 10, "Uploaded Dental Images", ln=True, fill=True)
    
    x_start = 10
    y_pos = pdf.get_y() + 2
    for img_path in image_paths[:3]: # Max 3 images as per LaTeX
        if os.path.exists(img_path):
            pdf.image(img_path, x=x_start, y=y_pos, w=60)
            x_start += 65
    pdf.set_y(y_pos + 45)
    pdf.ln(5)
    
    # Sections to display
    sections = [
        ("Summary of Problems", "summary_of_problems"),
        ("Clinical Diagnosis", "clinical_diagnosis"),
        ("Recommended Treatment Plan", "recommended_treatment")
    ]
    
    for title, key in sections:
        pdf.set_font("Arial", "B", 12)
        pdf.set_fill_color(240, 240, 240)
        pdf.cell(0, 10, title, ln=True, fill=True)
        pdf.set_font("Arial", "", 10)
        
        content = analysis.get(key, "No information available.")
        if not isinstance(content, str):
            content = str(content)
            
        pdf.multi_cell(0, 7, content)
        pdf.ln(2)
    
    # Disclaimer Section
    if pdf.get_y() > 240: # Check if we need a new page for disclaimer
        pdf.add_page()
        
    pdf.set_font("Arial", "B", 10)
    pdf.set_text_color(200, 0, 0)
    pdf.cell(0, 8, "MEDICAL DISCLAIMER", ln=True)
    pdf.set_font("Arial", "I", 9)
    pdf.set_text_color(0, 0, 0)
    disclaimer_text = "Before proceeding with any treatment or action based on this report, please consult our Smileyfy Dentist doctors for a physical examination. This AI-generated report is for information purposes and requires professional clinical validation."
    pdf.multi_cell(0, 5, disclaimer_text)
    pdf.ln(2)
    pdf.set_font("Arial", "B", 9)
    pdf.cell(0, 5, "For more information or to book an appointment, please contact: +91 82083 83072", ln=True)
    
    # Signature placeholder
    pdf.ln(5)
    pdf.set_font("Arial", "B", 10)
    pdf.cell(0, 10, "Dentist Signature: _______________________", ln=True, align="R")
    
    report_name = f"reports/report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
    os.makedirs("reports", exist_ok=True)
    pdf.output(report_name)
    return report_name
