import { Box, Typography, Button, Paper, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, Activity, Info, ArrowRight } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const cardStyle = {
    padding: 5,
    borderRadius: "24px",
    cursor: "pointer",
    textAlign: "center",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    background: "#ffffff",
    color: "#0f172a",
    border: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    "&:hover": {
      transform: "translateY(-8px)",
      borderColor: "#10b981",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)",
      "& .icon-box": {
        bgcolor: "#10b981",
        color: "#fff",
      }
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        background: "#f8fafc", // Clean, light slate background
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: { xs: 3, md: 6 },
      }}
    >
      <Box textAlign="center" sx={{ maxWidth: 1000, width: "100%" }}>
        {/* Badge */}
        <Box sx={{ 
          display: "inline-flex", 
          alignItems: "center", 
          bgcolor: "#f0fdf4", 
          color: "#166534", 
          px: 2, py: 0.5, 
          borderRadius: "20px", 
          border: "1px solid #dcfce7",
          mb: 3
        }}>
          <Typography variant="caption" fontWeight="bold" sx={{ letterSpacing: "0.5px" }}>
            POWERED BY MACHINE LEARNING
          </Typography>
        </Box>

        {/* Title */}
        <Typography variant="h2" sx={{ 
          fontWeight: 900, 
          color: "#0f172a", 
          mb: 2, 
          letterSpacing: "-1.5px",
          fontSize: { xs: "2.5rem", md: "3.75rem" }
        }}>
          Blood Group Detection <span style={{ color: "#10b981" }}>System</span>
        </Typography>

        <Typography variant="h6" sx={{ color: "#64748b", mb: 6, maxWidth: "700px", mx: "auto", fontWeight: 400 }}>
          An advanced medical analysis portal using deep learning to identify blood groups with precision and speed.
        </Typography>

        {/* Feature Cards */}
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={cardStyle} onClick={() => navigate("/dashboard")}>
              <Box className="icon-box" sx={{ p: 2, borderRadius: "16px", bgcolor: "#f1f5f9", color: "#475569", transition: "0.3s", mb: 2 }}>
                <LayoutDashboard size={32} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Dashboard
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b", mt: 1 }}>
                View your recent activity and saved analysis reports.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={cardStyle} onClick={() => navigate("/predict")}>
              <Box className="icon-box" sx={{ p: 2, borderRadius: "16px", bgcolor: "#f1f5f9", color: "#475569", transition: "0.3s", mb: 2 }}>
                <Activity size={32} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Run Prediction
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b", mt: 1 }}>
                Upload a sample and get instant AI-powered results.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={0} sx={cardStyle} onClick={() => navigate("/about")}>
              <Box className="icon-box" sx={{ p: 2, borderRadius: "16px", bgcolor: "#f1f5f9", color: "#475569", transition: "0.3s", mb: 2 }}>
                <Info size={32} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                About Project
              </Typography>
              <Typography variant="body2" sx={{ color: "#64748b", mt: 1 }}>
                Learn about the methodology and model accuracy.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Action Button */}
        <Button
          variant="contained"
          endIcon={<ArrowRight size={20} />}
          sx={{
            mt: 8,
            px: 6,
            py: 2,
            borderRadius: "16px",
            fontWeight: 800,
            fontSize: "1.1rem",
            textTransform: "none",
            backgroundColor: "#0f172a",
            boxShadow: "0 10px 15px -3px rgba(15, 23, 42, 0.2)",
            "&:hover": { 
              backgroundColor: "#1e293b",
              transform: "scale(1.02)"
            },
          }}
          onClick={() => navigate("/login")}
        >
          Get Started
        </Button>
      </Box>
    </Box>
  );
};

export default Home;