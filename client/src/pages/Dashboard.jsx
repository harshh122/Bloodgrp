import { useEffect, useState, useContext } from "react";
import {
  Typography,
  Box,
  Paper,
  CircularProgress,
  Grid,
  Divider,
} from "@mui/material";
import API from "../services/api";
import StatCard from "../components/StatCard";
import Chart from "../components/Chart";
import PieChartBox from "../components/PieChartBox";
import PredictionTable from "../components/PredictionTable";
import {
  User,
  Users,
  Activity,
  ChevronRight,
  BarChart3,
  PieChart as PieIcon,
} from "lucide-react";
import Layout from "../components/Layout";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const [data, setData] = useState({
    male: 0,
    female: 0,
    blood_groups: [],
    age_groups: [],
    recent_predictions: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/dashboard/"); // ✅ correct

        // ✅ safety fallback (prevents crash if API returns null)
        setData({
          male: res.data.male || 0,
          female: res.data.female || 0,
          blood_groups: res.data.blood_groups || [],
          age_groups: res.data.age_groups || [],
          recent_predictions: res.data.recent_predictions || [],
        });

      } catch (err) {
        console.error("Dashboard Error:", err);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout>
      <Box sx={{ p: { xs: 2, md: 5 }, maxWidth: "1600px", margin: "0 auto" }}>
        
        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: "#0f172a" }}>
            System Overview
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b", mt: 0.5 }}>
            Welcome,{" "}
            <strong>
              {user?.email?.split("@")[0] || "Researcher"}
            </strong>
          </Typography>
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4}>
            
            {/* ✅ FIXED GRID (MUI v6) */}
            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard title="Male Samples" value={data.male} icon={User} />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard title="Female Samples" value={data.female} icon={Users} />
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <StatCard title="Model Accuracy" value="98.4%" icon={Activity} />
            </Grid>

            {/* Bar Chart */}
            <Grid size={12}>
              <Paper sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}>
                <Box sx={{ p: 3, display: "flex", gap: 1 }}>
                  <BarChart3 size={20} />
                  <Typography fontWeight={700}>
                    Blood Group Distribution
                  </Typography>
                </Box>
                <Divider />
                <Box sx={{ p: 4, height: 400 }}>
                  <Chart
                    data={data.blood_groups}
                    xKey="type"
                    barKey="count"
                  />
                </Box>
              </Paper>
            </Grid>

            {/* Pie Chart */}
            <Grid size={12}>
              <Paper sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}>
                <Box sx={{ p: 3, display: "flex", gap: 1 }}>
                  <PieIcon size={20} />
                  <Typography fontWeight={700}>
                    Sample Ratios
                  </Typography>
                </Box>
                <Divider />
                <Box sx={{ p: 4, height: 500 }}>
                  <PieChartBox data={data.blood_groups} />
                </Box>
              </Paper>
            </Grid>

            {/* Table */}
            <Grid size={12}>
              <Paper sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}>
                <Box
                  sx={{
                    p: 3,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography fontWeight={800}>
                    Recent Prediction Logs
                  </Typography>
                  <Box sx={{ color: "#10b981", cursor: "pointer" }}>
                    EXPORT <ChevronRight size={16} />
                  </Box>
                </Box>
                <Divider />
                <Box sx={{ p: 2 }}>
                  <PredictionTable data={data.recent_predictions} />
                </Box>
              </Paper>
            </Grid>

          </Grid>
        )}
      </Box>
    </Layout>
  );
};

export default Dashboard;