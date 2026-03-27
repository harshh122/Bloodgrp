import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Box } from "@mui/material";

const Layout = ({ children }) => {
  const sidebarWidth = "260px"; // Matches Sidebar.jsx width

  return (
    <Box 
      sx={{ 
        display: "flex", 
        minHeight: "100vh", 
        width: "100%", 
        bgcolor: "#f8fafc", // Light premium slate background
        overflowX: "hidden"
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <Box 
        sx={{ 
          flexGrow: 1, 
          display: "flex", 
          flexDirection: "column",
          minHeight: "100vh",
          ml: { xs: 0, sm: sidebarWidth }, // Space for fixed sidebar
          width: { xs: "100%", sm: `calc(100% - ${sidebarWidth})` },
          transition: "all 0.3s ease",
          position: "relative"
        }}
      >
        {/* Sticky Navbar */}
        <Navbar />

        {/* Page Content Area */}
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1,
            p: { xs: 2, sm: 4, md: 5 },
            display: "flex",
            flexDirection: "column",
            bgcolor: "transparent", 
            overflow: "auto"
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;