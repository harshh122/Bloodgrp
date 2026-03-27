import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import { useState, useContext, useEffect } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ShieldCheck } from "lucide-react"; // Swapped to ShieldCheck for a "Verified" feel

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) navigate("/dashboard");
  }, [token, navigate]);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data.access_token, { email });
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8fafc", // Clean, light slate background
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
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)",
          }}
        >
          {/* 🛡️ Brand Icon */}
          <Box
            sx={{
              width: 64,
              height: 64,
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
            <ShieldCheck size={32} strokeWidth={2.5} />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 800, color: "#0f172a", mb: 1, letterSpacing: "-0.5px" }}>
            Welcome Back
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b", mb: 4, fontSize: "1rem" }}>
            Enter your credentials to access your portal
          </Typography>

          <Box component="form" noValidate sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <TextField
              fullWidth
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Mail size={20} color="#94a3b8" />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#0f172a",
                  backgroundColor: "#f8fafc",
                  borderRadius: "12px",
                  "& fieldset": { borderColor: "#e2e8f0" },
                  "&:hover fieldset": { borderColor: "#cbd5e1" },
                  "&.Mui-focused fieldset": { borderColor: "#10b981" },
                },
              }}
            />

            <TextField
              fullWidth
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock size={20} color="#94a3b8" />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#0f172a",
                  backgroundColor: "#f8fafc",
                  borderRadius: "12px",
                  "& fieldset": { borderColor: "#e2e8f0" },
                  "&:hover fieldset": { borderColor: "#cbd5e1" },
                  "&.Mui-focused fieldset": { borderColor: "#10b981" },
                },
              }}
            />

            <Button
              variant="contained"
              fullWidth
              disabled={loading}
              onClick={handleLogin}
              sx={{
                py: 1.8,
                mt: 1,
                borderRadius: "14px",
                fontWeight: 700,
                fontSize: "1rem",
                textTransform: "none",
                background: "#0f172a", // Solid slate button
                boxShadow: "0 10px 15px -3px rgba(15, 23, 42, 0.2)",
                "&:hover": {
                  background: "#1e293b",
                  boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.2)",
                },
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Sign In"}
            </Button>
          </Box>

          <Typography mt={4} sx={{ color: "#64748b", fontSize: "0.95rem" }}>
            Don't have an account?{" "}
            <Button 
              onClick={() => navigate("/register")} 
              sx={{ 
                color: "#10b981", 
                fontWeight: 700, 
                textTransform: "none",
                "&:hover": { bgcolor: "transparent", textDecoration: "underline" }
              }}
            >
              Create Account
            </Button>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;