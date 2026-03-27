import { Box, Button, Typography, IconButton, Badge } from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { LogOut, Bell, User } from "lucide-react";

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);

  return (
    <Box
      sx={{
        height: "72px", // Slightly taller for a more premium feel
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(12px)", 
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 32px",
        borderBottom: "1px solid #f1f5f9", // Matches sidebar border
        width: "100%",
        boxSizing: "border-box",
        position: "sticky",
        top: 0,
        zIndex: 1100,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
        {/* 🔔 Notifications */}
        <IconButton sx={{ color: "#64748b", "&:hover": { color: "#0f172a", bgcolor: "#f8fafc" } }}>
          <Badge variant="dot" color="error">
            <Bell size={20} />
          </Badge>
        </IconButton>

        {/* 👤 User Greeting (Optional/Context Dependent) */}
        {user?.email && (
          <Typography 
            variant="body2" 
            sx={{ 
              color: "#64748b", 
              fontWeight: 600, 
              display: { xs: "none", sm: "block" } 
            }}
          >
            {user.email}
          </Typography>
        )}

        {/* 🚪 Logout Button */}
        <Button 
          variant="outlined" 
          onClick={logout}
          startIcon={<LogOut size={16} />}
          sx={{
            borderRadius: "10px", // Rounded to match the new UI
            textTransform: "none",
            fontWeight: 700,
            fontSize: "0.85rem",
            px: 2.5,
            py: 0.8,
            color: "#475569", // Neutral slate for a cleaner look
            borderColor: "#e2e8f0",
            bgcolor: "transparent",
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              borderColor: "#ef4444",
              color: "#ef4444",
              backgroundColor: "#fef2f2",
              boxShadow: "none",
            },
          }}
        >
          Sign Out
        </Button>
      </Box>
    </Box>
  );
};

export default Navbar;