import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer, Legend } from "recharts";

// Professional muted palette
const PROFESSIONAL_COLORS = {
  male: "#3b82f6",    // blue
  female: "#ec4899",  // pink
  other: "#10b981",   // green (optional for other genders)
};

const PieChartBox = ({ data }) => {
  // If no data, show placeholder
  const chartData = data && data.length > 0 ? data : [
    { type: "male", count: 0 },
    { type: "female", count: 0 },
  ];

  return (
    <ResponsiveContainer width="100%" height={600}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="count"
          nameKey="type"
          cx="50%"
          cy="50%"
          innerRadius={120}
          outerRadius={180}
          paddingAngle={4}
          stroke="#fff"
          strokeWidth={2}
        >
          {chartData.map((entry) => (
            <Cell
              key={entry.type}
              fill={PROFESSIONAL_COLORS[entry.type] || PROFESSIONAL_COLORS.other}
              style={{ outline: "none" }}
            />
          ))}
        </Pie>

        <Tooltip
          contentStyle={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "4px",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            padding: "8px 12px",
          }}
          itemStyle={{
            color: "#0f172a",
            fontSize: "13px",
            fontWeight: 600,
          }}
          cursor={{ fill: "transparent" }}
        />

        <Legend
          verticalAlign="bottom"
          height={50}
          iconType="circle"
          iconSize={10}
          formatter={(value) => (
            <span
              style={{
                color: "#475569",
                fontSize: "12px",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.025em",
              }}
            >
              {value}
            </span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PieChartBox;