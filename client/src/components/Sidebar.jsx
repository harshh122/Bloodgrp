import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Activity, Info } from "lucide-react";
import { Box, Typography } from "@mui/material";

const Sidebar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Run Analysis", path: "/predict", icon: <Activity size={18} /> },
    { name: "Project Info", path: "/about", icon: <Info size={18} /> },
  ];

  return (
    <Box
      sx={{
        width: "260px",
        height: "100vh",
        background: "#ffffff",
        color: "#0f172a",
        padding: "24px 16px",
        position: "fixed",
        top: 0,
        left: 0,
        borderRight: "1px solid #f1f5f9",
        zIndex: 1200,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {/* Logo Section */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 5, px: 1.5 }}>
        <Box 
          sx={{ 
            width: 36, 
            height: 36, 
            bgcolor: "#0f172a", 
            borderRadius: "10px", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            color: "#10b981"
          }}
        >
          <Activity size={22} strokeWidth={2.5} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: "-0.8px", color: "#0f172a", fontSize: "1.35rem" }}>
          Hema<span style={{ color: "#10b981" }}>Scan</span>
        </Typography>
      </Box>

      {/* Navigation Section */}
      <Typography
        variant="caption"
        sx={{
          color: "#94a3b8",
          fontWeight: 700,
          px: 2,
          mb: 1.5,
          textTransform: "uppercase",
          letterSpacing: "1px",
          fontSize: "0.65rem"
        }}
      >
        Main Menu
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;

          return (
            <Link key={link.path} to={link.path} style={{ textDecoration: "none" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  color: isActive ? "#0f172a" : "#64748b",
                  background: isActive ? "#f8fafc" : "transparent",
                  border: isActive ? "1px solid #e2e8f0" : "1px solid transparent",
                  transition: "all 0.2s",
                  "&:hover": {
                    background: isActive ? "#f1f5f9" : "#f8fafc",
                    color: "#0f172a",
                    transform: "translateX(4px)"
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", color: isActive ? "#10b981" : "inherit" }}>
                  {link.icon}
                </Box>
                <Typography sx={{ fontWeight: isActive ? 700 : 600, fontSize: "0.925rem" }}>
                  {link.name}
                </Typography>
              </Box>
            </Link>
          );
        })}
      </Box>
    </Box>
  );
};

export default Sidebar;