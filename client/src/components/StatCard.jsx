import { Card, CardContent, Typography, Box } from "@mui/material";

const StatCard = ({ title, value, color = "#10b981", icon: Icon }) => {
  return (
    <Card
      sx={{
        bgcolor: "background.paper", // Clean white background
        borderRadius: 2,             // Slightly more pronounced corners
        border: "1px solid",
        borderColor: "divider",      // Subtle light-gray border
        borderTop: `4px solid ${color}`, // Accent bar at the top
        boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          
          {/* Text Section */}
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: "text.secondary",
                fontWeight: 700,
                letterSpacing: "0.05em",
                lineHeight: 1.2,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "text.primary",
                mt: 0.5,
                letterSpacing: "-0.02em",
              }}
            >
              {value}
            </Typography>
          </Box>

          {/* Icon Section */}
          {Icon && (
            <Box
              sx={{
                backgroundColor: `${color}1A`, // ~10% opacity for subtle icon background
                color: color,
                borderRadius: 1.5, // 6px
                p: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={24} strokeWidth={2} />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;