import { useState } from "react";
import { Box, Typography, Button, Paper, CircularProgress, Card } from "@mui/material";
import { Upload, CheckCircle, AlertCircle, Image as ImageIcon, X } from "lucide-react";
import API from "../services/api";
import toast from "react-hot-toast";

const Predict = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null); 
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select an image first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    try {
      const res = await API.post("/predict/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
      toast.success("Analysis Complete!");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: "900px", mx: "auto" }}>
      <Typography variant="h4" sx={{ fontWeight: 800, color: "#0f172a", mb: 1, letterSpacing: "-0.5px" }}>
        AI Blood Analysis
      </Typography>
      <Typography variant="body1" sx={{ color: "#64748b", mb: 4, fontSize: "1.1rem" }}>
        Upload a high-resolution microscopic sample for instant blood group detection.
      </Typography>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" }, gap: 4 }}>
        
        {/* --- LEFT: UPLOAD BOX --- */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: "24px",
            background: "#ffffff",
            border: "2px dashed #e2e8f0",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "350px",
            transition: "all 0.2s ease-in-out",
            "&:hover": { borderColor: "#10b981", background: "#f8fafc" }
          }}
        >
          {preview ? (
            <Box sx={{ width: "100%", position: "relative" }}>
              <img 
                src={preview} 
                alt="Preview" 
                style={{ width: "100%", borderRadius: "16px", maxHeight: "280px", objectFit: "cover", border: "1px solid #e2e8f0" }} 
              />
              <Button 
                variant="contained" 
                onClick={() => {setFile(null); setPreview(null);}}
                sx={{ 
                  position: "absolute", top: 12, right: 12, 
                  minWidth: 0, p: 1, borderRadius: "50%", 
                  bgcolor: "#ef4444", "&:hover": { bgcolor: "#b91c1c" } 
                }}
              >
                <X size={18} />
              </Button>
            </Box>
          ) : (
            <>
              <Box sx={{ bgcolor: "#f0fdf4", p: 3, borderRadius: "50%", mb: 2 }}>
                <Upload size={40} color="#10b981" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", mb: 1 }}>Select Image</Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
                Supports JPG, PNG (Max 5MB)
              </Typography>
            </>
          )}

          <input
            accept="image/*"
            style={{ display: "none" }}
            id="upload-button"
            type="file"
            onChange={handleFileChange}
          />
          <label htmlFor="upload-button">
            {!preview && (
              <Button 
                variant="outlined" 
                component="span" 
                sx={{ 
                  color: "#475569", 
                  borderColor: "#cbd5e1", 
                  borderRadius: "12px", 
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": { borderColor: "#1e293b", bgcolor: "transparent" }
                }}
              >
                Browse Files
              </Button>
            )}
          </label>

          {preview && !result && (
            <Button
              fullWidth
              variant="contained"
              onClick={handleUpload}
              disabled={loading}
              sx={{
                mt: 3,
                bgcolor: "#0f172a",
                color: "#fff",
                py: 1.8,
                fontSize: "1rem",
                fontWeight: 700,
                borderRadius: "14px",
                textTransform: "none",
                boxShadow: "0 10px 15px -3px rgba(15, 23, 42, 0.2)",
                "&:hover": { bgcolor: "#1e293b" }
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Run AI Analysis"}
            </Button>
          )}
        </Paper>

        {/* --- RIGHT: RESULTS BOX --- */}
        <Box>
          {result ? (
            <Card
              elevation={0}
              sx={{
                p: 4,
                borderRadius: "24px",
                background: "#ffffff",
                border: "1px solid #10b981",
                textAlign: "center",
                boxShadow: "0 20px 25px -5px rgba(16, 185, 129, 0.05)"
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                <CheckCircle size={48} color="#10b981" />
              </Box>
              <Typography variant="body2" sx={{ color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>
                Prediction Result
              </Typography>
              <Typography variant="h2" sx={{ fontWeight: 900, color: "#10b981", my: 2 }}>
                {result.blood_group}
              </Typography>
              <Box sx={{ bgcolor: "#f8fafc", p: 2, borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <Typography variant="body2" sx={{ color: "#475569" }}>
                  Confidence Score: <strong style={{ color: "#0f172a" }}>{result.confidence}</strong>
                </Typography>
              </Box>
            </Card>
          ) : (
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: "24px",
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#94a3b8"
              }}
            >
              <AlertCircle size={40} strokeWidth={1.5} style={{ marginBottom: "16px" }} />
              <Typography sx={{ fontWeight: 500, textAlign: "center", color: "#64748b" }}>
                Analysis results will appear here once the image is processed.
              </Typography>
            </Paper>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Predict;