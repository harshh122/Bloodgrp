import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  CircularProgress,
  InputAdornment,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, UserPlus, User, Calendar, Users } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    const { name, email, age, gender, password } = formData;
    
    if (!name || !email || !age || !gender || !password) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await API.post("/auth/register", formData);
      toast.success("Account created successfully!");
      navigate("/login"); 
    } catch (err) {
      toast.error(err.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // Modern SaaS Field Styles
  const fieldStyles = {
    "& .MuiOutlinedInput-root": {
      color: "#0f172a",
      backgroundColor: "#f8fafc",
      borderRadius: "12px",
      "& fieldset": { borderColor: "#e2e8f0" },
      "&:hover fieldset": { borderColor: "#cbd5e1" },
      "&.Mui-focused fieldset": { borderColor: "#10b981" },
    },
    "& .MuiInputLabel-root": { color: "#64748b", fontWeight: 500 },
    "& .MuiSelect-icon": { color: "#94a3b8" },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8fafc",
        p: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 5 },
            borderRadius: "24px",
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            textAlign: "center",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)",
          }}
        >
          {/* 🧬 Brand Icon */}
          <Box 
            sx={{ 
              width: 64, height: 64, 
              bgcolor: "#f0fdf4", 
              borderRadius: "18px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              margin: "0 auto 24px", 
              color: "#10b981",
              border: "1px solid #dcfce7"
            }}
          >
            <UserPlus size={32} strokeWidth={2.5} />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 800, color: "#0f172a", mb: 1, letterSpacing: "-0.5px" }}>
            Join Us
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b", mb: 4, fontSize: "1rem" }}>
            Create your researcher profile
          </Typography>

          <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <TextField
              fullWidth
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              InputProps={{
                startAdornment: <InputAdornment position="start"><User size={18} color="#94a3b8" /></InputAdornment>,
              }}
              sx={fieldStyles}
            />

            <TextField
              fullWidth
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Mail size={18} color="#94a3b8" /></InputAdornment>,
              }}
              sx={fieldStyles}
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                fullWidth
                name="age"
                type="number"
                placeholder="Age"
                onChange={handleChange}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><Calendar size={18} color="#94a3b8" /></InputAdornment>,
                }}
                sx={fieldStyles}
              />

              <TextField
                select
                fullWidth
                name="gender"
                label="Gender"
                value={formData.gender}
                onChange={handleChange}
                sx={fieldStyles}
              >
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
            </Box>

            <TextField
              fullWidth
              name="password"
              type="password"
              placeholder="Create Password"
              onChange={handleChange}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Lock size={18} color="#94a3b8" /></InputAdornment>,
              }}
              sx={fieldStyles}
            />

            <Button
              variant="contained"
              fullWidth
              disabled={loading}
              onClick={handleRegister}
              sx={{
                py: 1.8,
                borderRadius: "14px",
                fontWeight: 700,
                fontSize: "1rem",
                textTransform: "none",
                background: "#0f172a",
                boxShadow: "0 10px 15px -3px rgba(15, 23, 42, 0.2)",
                mt: 1,
                "&:hover": { 
                  background: "#1e293b",
                  boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.2)"
                },
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Create Account"}
            </Button>
          </Box>

          <Typography mt={4} sx={{ color: "#64748b", fontSize: "0.95rem" }}>
            Already have an account?{" "}
            <Button 
              onClick={() => navigate("/login")} 
              sx={{ 
                color: "#10b981", 
                fontWeight: 700, 
                textTransform: "none",
                "&:hover": { bgcolor: "transparent", textDecoration: "underline" }
              }}
            >
              Sign In
            </Button>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;