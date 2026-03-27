import { useContext } from "react";
import AppRoutes from "./routes";
import { AuthContext } from "./context/AuthContext";
import { Box, CircularProgress, ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const lightClassyTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { 
      main: '#059669', // Sophisticated Emerald
      dark: '#047857',
    },
    background: {
      default: '#f8fafc', // Ultra-light slate (not pure white, looks more premium)
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a', // Deep slate for readability
      secondary: '#64748b',
    },
  },
  shape: {
    borderRadius: 2, // 👈 Almost sharp corners (very professional)
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", "Roboto", sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.02em' },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', // Subtle shadow
          border: '1px solid #e2e8f0', // Crisp border
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
  },
});

function App() {
  const { loading } = useContext(AuthContext);

  if (loading) {
    return (
      <Box sx={{ display: "flex", height: "100vh", bgcolor: "#f8fafc", justifyContent: "center", alignItems: "center" }}>
        <CircularProgress sx={{ color: "#059669" }} thickness={5} />
      </Box>
    );
  }

  return (
    <ThemeProvider theme={lightClassyTheme}>
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;