import google.generativeai as genai
import os
from typing import List, Dict
import json
import re

def clean_text_formatting(text):
    if not text:
        return ""
    # Remove markdown bold/italic symbols
    text = re.sub(r'[*_]{1,3}', '', text)
    # Remove hashtags (headers)
    text = re.sub(r'#+\s*', '', text)
    # Remove backticks
    text = text.replace('`', '')
    # Normalize whitespace
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

async def analyze_dental_images(image_data: List[Dict]) -> Dict:
    # Print file path for debugging
    print(f"   [Gemini Service] Running from: {os.path.abspath(__file__)}")
    
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise Exception("GEMINI_API_KEY not found in environment variables")
    
    # Clean the key
    api_key = api_key.strip().strip('"').strip("'")
    print(f"   [Gemini Service] Using Key: {api_key[:4]}...{api_key[-4:]} (Len: {len(api_key)})")
    
    genai.configure(api_key=api_key)
    # Reverting for stability: gemini-2.5-flash DOES NOT EXIST. Using 1.5-flash.
    model = genai.GenerativeModel('gemini-2.5-flash')
    prompt = """
    You are an expert Dentist. Analyze the attached dental images and provide a professional clinical report.
    Identify any visible issues such as cavities, gum disease, misalignment, or hygiene concerns.
    
    IMPORTANT: Provide the response in PLAIN TEXT without any markdown formatting such as:
    - No bold symbols (e.g., do NOT use **text**)
    - No bullet points symbols (e.g., do NOT use *)
    - No hashtags or headers (e.g., do NOT use ###)
    
    The response must be professional, clinical, and easy to read in a PDF report.
    
    Return the response strictly in the following JSON format:
    {
      "clinical_diagnosis": "Clear description of findings in plain text...",
      "recommended_treatment": "Detailed treatment plan in plain text...",
      "summary_of_problems": "Short summary of main issues in plain text..."
    }
    """
    
    contents = [prompt]
    for img in image_data:
        contents.append({
            "mime_type": img["mime_type"],
            "data": img["content"]
        })
    
    print("   [Gemini Service] Calling Google AI backend...")
    response = model.generate_content(contents)
    print("   [Gemini Service] Response received")
    
    try:
        # Clean up response text if it contains markdown code blocks
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:-3].strip()
        data = json.loads(text)
        
        # Robustly clean all strings in the response
        cleaned_data = {k: clean_text_formatting(v) for k, v in data.items()}
        return cleaned_data
        
    except Exception as e:
        # Fallback if Gemini doesn't return perfect JSON
        print(f"   [Gemini Service] JSON Parsing failed, using fallback. Error: {str(e)}")
        raw_text = response.text if hasattr(response, 'text') else "Analysis failed"
        return {
            "clinical_diagnosis": clean_text_formatting(raw_text),
            "recommended_treatment": "Consult a dentist for a professional evaluation.",
            "summary_of_problems": "Analysis completed with formatting issues."
        }
