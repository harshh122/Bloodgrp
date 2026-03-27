import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell
} from "recharts";

const Chart = ({ data, xKey, barKey }) => {
  // A professional SaaS palette: Emerald and Teal tones
  const colors = ["#10b981", "#059669", "#0d9488", "#14b8a6", "#2dd4bf"];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 10 }}>
        {/* Subtle, light slate grid lines */}
        <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
        
        <XAxis 
          dataKey={xKey} 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }} 
          dy={15}
        />
        
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: "#94a3b8", fontSize: 11 }} 
        />

        <Tooltip 
          cursor={{ fill: "#f8fafc" }}
          contentStyle={{ 
            backgroundColor: "#ffffff", 
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)",
            padding: "10px 14px"
          }}
          labelStyle={{ color: "#0f172a", fontWeight: 800, marginBottom: "4px" }}
          itemStyle={{ color: "#10b981", fontWeight: 700, fontSize: "13px" }}
        />

        <Bar 
          dataKey={barKey} 
          radius={[8, 8, 0, 0]} // Slightly more rounded for that modern look
          barSize={45}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={colors[index % colors.length]} 
              fillOpacity={0.9}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default Chart;