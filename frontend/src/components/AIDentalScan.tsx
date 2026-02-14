import { useState, useCallback } from "react";
import { Upload, Camera, X, Loader2, CheckCircle2, AlertCircle, Sparkles, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  label: string;
}

interface AnalysisResult {
  clinical_diagnosis: string;
  recommended_treatment: string;
  summary_of_problems: string;
}

const imageLabels = ["Front View", "Left Angle", "Right Angle"];

const AIDentalScan = () => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [reportUrl, setReportUrl] = useState<string | null>(null);

  // Patient details state
  const [showModal, setShowModal] = useState(false);
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    age: "",
    gender: "",
    contact: ""
  });

  const handleImageUpload = useCallback((files: FileList | null, index: number) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    const preview = URL.createObjectURL(file);
    const newImage: UploadedImage = {
      id: `img-${index}-${Date.now()}`,
      file,
      preview,
      label: imageLabels[index],
    };

    setImages((prev) => {
      const updated = [...prev];
      const existingIndex = updated.findIndex((img) => img.label === imageLabels[index]);
      if (existingIndex >= 0) {
        URL.revokeObjectURL(updated[existingIndex].preview);
        updated[existingIndex] = newImage;
      } else {
        updated.push(newImage);
      }
      return updated;
    });
  }, []);

  const removeImage = (id: string) => {
    setImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img) URL.revokeObjectURL(img.preview);
      return prev.filter((i) => i.id !== id);
    });
    setScanComplete(false);
    setAnalysis(null);
    setReportUrl(null);
  };

  const handleScanClick = () => {
    if (images.length < 1) return;
    setShowModal(true);
  };

  const startScan = async () => {
    if (!patientInfo.name || !patientInfo.age) {
      toast.error("Please fill in patient details");
      return;
    }

    setShowModal(false);
    setIsScanning(true);
    setScanComplete(false);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("name", patientInfo.name);
      formData.append("age", patientInfo.age);
      formData.append("gender", patientInfo.gender);
      formData.append("contact", patientInfo.contact);

      images.forEach((img) => {
        formData.append("images", img.file);
      });

      const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      setAnalysis(data.analysis);

      // If the path is already a full GCS URL, use it. Otherwise, append to API_BASE_URL.
      const fullReportUrl = data.report_url.startsWith("http")
        ? data.report_url
        : `${API_BASE_URL}${data.report_url}`;

      setReportUrl(fullReportUrl);
      setScanComplete(true);
      toast.success("Analysis complete! You can now download your report.");
    } catch (error) {
      console.error("Scan error:", error);
      toast.error("Failed to connect to backend. Please ensure the backend server is running.");
    } finally {
      setIsScanning(false);
    }
  };

  const downloadReport = () => {
    if (reportUrl) {
      window.open(reportUrl, "_blank");
    }
  };

  return (
    <section id="ai-scan" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            AI-Powered Analysis
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            Interactive AI Dental Scan
          </h2>
          <p className="text-lg text-muted-foreground">
            Upload photos of your teeth and let our AI act as your virtual Dentist to analyze your smile.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Upload Area */}
          <div className="bg-card rounded-3xl p-6 md:p-10 shadow-elevated border border-border/50">
            <h3 className="font-display font-semibold text-xl text-foreground mb-6 text-center">
              Upload Your Smile Photos
            </h3>

            {/* Image Upload Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {imageLabels.map((label, index) => {
                const uploadedImage = images.find((img) => img.label === label);

                return (
                  <div key={label} className="relative">
                    <label className="block cursor-pointer group">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e.target.files, index)}
                        disabled={isScanning}
                      />
                      <div
                        className={`relative aspect-square rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden ${uploadedImage
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50 bg-background group-hover:bg-secondary/50"
                          }`}
                      >
                        {uploadedImage ? (
                          <>
                            <img
                              src={uploadedImage.preview}
                              alt={label}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                removeImage(uploadedImage.id);
                              }}
                              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-foreground/80 text-background flex items-center justify-center hover:bg-foreground transition-colors"
                              disabled={isScanning}
                            >
                              <X className="w-4 h-4" />
                            </button>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-3">
                              <span className="text-sm font-medium text-background">{label}</span>
                            </div>
                          </>
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                            <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                              {index === 0 ? (
                                <Camera className="w-7 h-7 text-primary" />
                              ) : (
                                <Upload className="w-7 h-7 text-primary" />
                              )}
                            </div>
                            <div className="text-center">
                              <p className="font-medium text-foreground text-sm">{label}</p>
                              <p className="text-xs text-muted-foreground mt-1">Click to upload</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </label>
                  </div>
                );
              })}
            </div>

            {/* Scan Button */}
            <div className="text-center">
              <Button
                variant="cta"
                size="lg"
                onClick={handleScanClick}
                disabled={images.length < 1 || isScanning}
                className="min-w-[200px]"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Scan My Smile
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Upload at least 1 photo to start the scan
              </p>
            </div>

            {/* Scanning Animation */}
            {isScanning && (
              <div className="mt-8 p-6 rounded-2xl bg-secondary/50 animate-pulse">
                <div className="flex items-center justify-center gap-4">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">AI is analyzing your smile...</p>
                    <p className="text-sm text-muted-foreground">Acting as your virtual Dentist</p>
                  </div>
                </div>
              </div>
            )}

            {/* Results */}
            {scanComplete && analysis && (
              <div className="mt-8 space-y-4 animate-fade-up">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                    <h4 className="font-display font-semibold text-lg text-foreground">
                      Professional AI Insights Ready
                    </h4>
                  </div>
                  <Button
                    onClick={downloadReport}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90"
                    size="sm"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF Report
                  </Button>
                </div>

                <div className="p-6 rounded-2xl bg-background border border-border/50 shadow-soft">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText className="w-5 h-5 text-primary" />
                    <h5 className="font-bold text-foreground">Clinical Diagnosis</h5>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                    {analysis.clinical_diagnosis}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-background border border-border/50 shadow-soft">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    <h5 className="font-bold text-foreground">Recommended Treatment</h5>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                    {analysis.recommended_treatment}
                  </p>
                </div>

                {/* Disclaimer */}
                <div className="mt-6 p-4 rounded-xl bg-accent/20 border border-accent/30">
                  <p className="text-sm text-accent-foreground">
                    <strong>Disclaimer:</strong> This report is generated by AI for informational purposes and serves as a preliminary evaluation. It does not replace a physical examination by a licensed dentist.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Patient Details Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Patient Information</DialogTitle>
            <DialogDescription>
              Please enter patient details for the dental report.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input
                id="name"
                value={patientInfo.name}
                onChange={(e) => setPatientInfo({ ...patientInfo, name: e.target.value })}
                className="col-span-3"
                placeholder="Full Name"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="age" className="text-right">Age</Label>
              <Input
                id="age"
                value={patientInfo.age}
                onChange={(e) => setPatientInfo({ ...patientInfo, age: e.target.value })}
                className="col-span-3"
                placeholder="Years"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="gender" className="text-right">Gender</Label>
              <Input
                id="gender"
                value={patientInfo.gender}
                onChange={(e) => setPatientInfo({ ...patientInfo, gender: e.target.value })}
                className="col-span-3"
                placeholder="Male/Female/Other"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="contact" className="text-right">Contact</Label>
              <Input
                id="contact"
                value={patientInfo.contact}
                onChange={(e) => setPatientInfo({ ...patientInfo, contact: e.target.value })}
                className="col-span-3"
                placeholder="Phone or Email"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" onClick={startScan}>Analyze My Smile</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AIDentalScan;
