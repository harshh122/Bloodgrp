import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Typography,
  TableContainer
} from "@mui/material";

const PredictionTable = ({ data }) => {
  return (
    <TableContainer>
      <Table sx={{ minWidth: 600 }}>
        <TableHead sx={{ bgcolor: "#f8fafc" }}>
          <TableRow>
            <TableCell sx={{ color: "text.secondary", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Researcher / User
            </TableCell>
            <TableCell sx={{ color: "text.secondary", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Result
            </TableCell>
            <TableCell sx={{ color: "text.secondary", fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Confidence Analysis
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {data.length > 0 ? (
            data.map((row, i) => (
              <TableRow 
                key={i} 
                sx={{ 
                  "&:hover": { backgroundColor: "#f1f5f9" },
                  transition: "background-color 0.2s ease"
                }}
              >
                {/* Email Column */}
                <TableCell sx={{ color: "text.primary", fontWeight: 500, borderBottom: "1px solid #e2e8f0" }}>
                  {row.email}
                </TableCell>

                {/* Blood Group Badge Column */}
                <TableCell sx={{ borderBottom: "1px solid #e2e8f0" }}>
                  <Box
                    sx={{
                      display: "inline-flex",
                      px: 1.5,
                      py: 0.25,
                      borderRadius: "4px", // Sharp, professional corners
                      backgroundColor: "#ecfdf5", // Light emerald tint
                      color: "#059669",     // Deep emerald text
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      border: "1px solid #d1fae5"
                    }}
                  >
                    {row.blood_group}
                  </Box>
                </TableCell>

                {/* Confidence Column with Minimalist Bar */}
                <TableCell sx={{ borderBottom: "1px solid #e2e8f0" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box 
                      sx={{ 
                        width: "120px", 
                        height: "4px", 
                        bgcolor: "#e2e8f0", 
                        borderRadius: "2px",
                        overflow: "hidden"
                      }}
                    >
                      <Box 
                        sx={{ 
                          width: row.confidence, 
                          height: "100%", 
                          bgcolor: parseInt(row.confidence) > 85 ? "#10b981" : "#f59e0b",
                          transition: "width 1s ease-in-out"
                        }} 
                      />
                    </Box>
                    <Typography sx={{ color: "text.secondary", fontSize: "0.85rem", fontWeight: 600 }}>
                      {row.confidence}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={3} align="center" sx={{ color: "text.secondary", py: 8 }}>
                <Typography variant="body2">No recent analytical data available.</Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PredictionTable;