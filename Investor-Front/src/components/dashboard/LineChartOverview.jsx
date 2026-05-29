
import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label, extraTooltipFields = [] }) => {
  if (active && payload && payload.length) {
    const row = payload[0].payload; // Full data row

    return (
      <div className="bg-white p-3 rounded-lg shadow border text-sm">
        <p className="font-semibold mb-1">Year: {label}</p>

        {/* Show ONLY the fields user selects */}
        {extraTooltipFields.map((field) => (
          row[field] ? (
            <p key={field}>
              {field.replace(/([A-Z])/g, " $1").replace(/^\w/, (c) => c.toUpperCase())}:
              <span className="font-medium"> {row[field]}</span>
            </p>
          ) : null
        ))}

        {/* Auto-loop bar values */}
        {payload.map((entry) => (
          <p key={entry.dataKey} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const LineChartOverview = ({
  title = "Line Chart",
  data = [],
  xAxisKey,
  lineKeys = [], // [{ key: "income", color: "#2563eb", name: "Income" }]
  strokeWidth = 3,
  extraTooltipFields = [],     
}) => {
  return (
    <div className="w-full bg-white p-4 rounded-xl shadow">
      {title && <h2 className="text-xl font-semibold mb-4 text-[#E53935]">{title}</h2>}

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisKey} />
          <YAxis />
         <Tooltip content={<CustomTooltip extraTooltipFields={extraTooltipFields} />} />
          <Legend />

          {/* Auto-loop all lines */}
          {lineKeys.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              stroke={line.color}
              strokeWidth={strokeWidth}
              name={line.name}
              dot={true}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartOverview;
