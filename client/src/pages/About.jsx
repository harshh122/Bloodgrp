import Layout from "../components/Layout";
import {
  Typography,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

// --- Fingerprint Patterns for Cards ---
const fingerprintPatterns = [
  {
    name: "Loop",
    description: "Ridge enters & exits from same side. Most common, occurs in multiple blood groups.",
    bloodIcon: "🅱️",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Fingerprint-loop.png",
  },
  {
    name: "Right Loop",
    description: "Ridge flows from right side. Slightly more common in A+ / B+.",
    bloodIcon: "🅰️",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Fingerprint-loop.png",
  },
  {
    name: "Left Loop",
    description: "Ridge flows from left side. Observed across A+, B+, O+.",
    bloodIcon: "🅾️",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Fingerprint-loop.png",
  },
  {
    name: "Whorl",
    description: "Circular / spiral ridges. Medium frequency, correlates more with O+.",
    bloodIcon: "🅾️",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Fingerprint-whorl.png",
  },
  {
    name: "Arch",
    description: "Ridge flows side-to-side, no loop. Simpler structure, often O+.",
    bloodIcon: "🅰️",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Fingerprint-arch.png",
  },
  {
    name: "Tented Arch",
    description: "Arch with small tented rise. Rare, mostly O+.",
    bloodIcon: "🅾️",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Fingerprint-arch.png",
  },
  {
    name: "Central Pocket",
    description: "Circular pattern with inner core. Rare, mostly O+, AB+ occasional.",
    bloodIcon: "AB+",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Fingerprint-whorl.png",
  },
  {
    name: "Double Loop",
    description: "Two loop formations combined. Rare, variable across blood groups.",
    bloodIcon: "A+/B+",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Fingerprint-loop.png",
  },
];

// --- Combined Data for Table ---
const combinedData = [
  {
    pattern: "Loop / Right Loop / Left Loop",
    description: "Ridges enter & exit from same side; flows from right or left.",
    variability: "Most common pattern, occurs in multiple blood groups.",
    bloodGroups: [
      { group: "A+", probability: 40, reason: "Ridges dense with smooth flow." },
      { group: "B+", probability: 25, reason: "Slight variation in ridge gap." },
      { group: "O+", probability: 20, reason: "Wider ridge spacing." },
    ],
  },
  {
    pattern: "Whorl",
    description: "Circular / spiral ridges forming whorls.",
    variability: "Medium frequency, correlates more with O+.",
    bloodGroups: [
      { group: "O+", probability: 35, reason: "Circular pattern detected." },
      { group: "AB+", probability: 15, reason: "Rare, complex structure." },
    ],
  },
  {
    pattern: "Arch / Tented Arch",
    description: "Ridges flow side-to-side, sometimes with tented rise.",
    variability: "Rare pattern, mostly O+.",
    bloodGroups: [
      { group: "O+", probability: 40, reason: "Simpler ridge structure." },
      { group: "A-", probability: 10, reason: "Low occurrence rate." },
    ],
  },
  {
    pattern: "Central Pocket",
    description: "Circular pattern with inner core.",
    variability: "Rare, mostly O+, AB+ occasional.",
    bloodGroups: [
      { group: "O+", probability: 25, reason: "Inner core detected." },
      { group: "AB+", probability: 10, reason: "Occasional occurrence." },
    ],
  },
  {
    pattern: "Double Loop",
    description: "Two loop formations combined.",
    variability: "Rare, variable across blood groups.",
    bloodGroups: [
      { group: "A+", probability: 15, reason: "Double ridge formations." },
      { group: "B+", probability: 15, reason: "Rare combination pattern." },
      { group: "O+", probability: 10, reason: "Low frequency occurrence." },
    ],
  },
];

// --- Helper to Color Probability ---
const getProbabilityColor = (prob) => {
  if (prob >= 40) return "#10b981"; // Emerald Green
  if (prob >= 20) return "#f59e0b"; // Amber
  return "#ef4444";                 // Red
};

// --- About Page ---
const About = () => {
  return (
    <Layout>
      <Box sx={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", p: { xs: 2, sm: 4 } }}>
        <Box sx={{ maxWidth: 1200, width: "100%" }}>

          {/* Intro */}
          <Paper elevation={0} sx={{ p: { xs: 3, sm: 5 }, borderRadius: "16px", mb: 5, background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
            <Typography variant="h3" align="center" sx={{ fontWeight: 800, color: "#0f172a", mb: 2 }}>
              About Blood Groups & Fingerprints
            </Typography>
            <Typography paragraph sx={{ fontSize: "1.15rem", textAlign: "justify", color: "#475569", lineHeight: 1.7 }}>
              Blood groups are classified based on antigens on red blood cells: A, B, AB, and O. The Rh factor classifies blood into positive (+) or negative (-). Fingerprints show unique ridge patterns.
            </Typography>
            <Typography paragraph sx={{ fontSize: "1.15rem", textAlign: "justify", color: "#475569", lineHeight: 1.7 }}>
              This project predicts blood groups using fingerprint patterns and machine learning, providing a fast, non-invasive, and scientific method.
            </Typography>
          </Paper>

          {/* Fingerprint Cards */}
          <Typography variant="h5" align="center" sx={{ mb: 3, fontWeight: 700, color: "#0f172a" }}>
            Fingerprint Patterns
          </Typography>
          <Box sx={{ display: "flex", overflowX: "auto", gap: 3, pb: 4, "&::-webkit-scrollbar": { height: 8 }, "&::-webkit-scrollbar-thumb": { backgroundColor: "#cbd5e1", borderRadius: 4 }, "&::-webkit-scrollbar-track": { backgroundColor: "transparent" } }}>
            {fingerprintPatterns.map((pattern) => (
              <Card key={pattern.name} elevation={0} sx={{ minWidth: 280, flex: "0 0 auto", borderRadius: "16px", border: "1px solid #e2e8f0", background: "#ffffff", transition: "all 0.3s ease", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" } }}>
                <CardMedia component="img" image={pattern.img} alt={pattern.name} sx={{ height: 220, objectFit: "contain", p: 2, backgroundColor: "#f8fafc", borderBottom: "1px solid #e2e8f0" }} />
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#0f172a", mr: 1 }}>{pattern.name}</Typography>
                    <Typography variant="h6">{pattern.bloodIcon}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: "#64748b", lineHeight: 1.6 }}>{pattern.description}</Typography>
                </CardContent>
              </Card>
            ))}
          </Box>

          {/* Data Table */}
          <Typography variant="h5" align="center" sx={{ mt: 5, mb: 3, fontWeight: 700, color: "#0f172a" }}>
            Probabilities & Analysis
          </Typography>
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: "12px", background: "#ffffff", border: "1px solid #e2e8f0", mb: 5, overflow: "hidden" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                  <TableCell sx={{ color: "#475569", fontWeight: 700, textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.05em" }}>Pattern</TableCell>
                  <TableCell sx={{ color: "#475569", fontWeight: 700, textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.05em" }}>Features</TableCell>
                  <TableCell sx={{ color: "#475569", fontWeight: 700, textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.05em" }}>Blood Group Probabilities</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {combinedData.map((row, idx) => (
                  <TableRow key={idx} sx={{ "&:last-child td, &:last-child th": { border: 0 }, "&:hover": { bgcolor: "#f1f5f9" } }}>
                    <TableCell sx={{ color: "#0f172a", fontWeight: 600 }}>{row.pattern}</TableCell>
                    <TableCell sx={{ color: "#64748b" }}>{row.description}</TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {row.bloodGroups.map((bg, i) => (
                          <Box key={i} sx={{ px: 1.5, py: 0.5, borderRadius: "6px", backgroundColor: getProbabilityColor(bg.probability), color: "#fff", fontSize: "0.75rem", fontWeight: 700 }}>
                            {bg.group}: {bg.probability}%
                          </Box>
                        ))}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

        </Box>
      </Box>
    </Layout>
  );
};

export default About;