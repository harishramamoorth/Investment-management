
import React from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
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

const BarChartOverview = ({
  title = "Bar Chart",
  data = [],
  xAxisKey,
  barKeys = [], 
  barSize = 35,
  extraTooltipFields = [],     
}) => {
  return (
    <div className="w-full bg-white p-4 rounded-xl shadow">
      {title && <h2 className="text-xl font-semibold mb-4 text-[#E53935]">{title}</h2>}

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barSize={barSize}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisKey} />
          <YAxis />
          <Tooltip content={<CustomTooltip extraTooltipFields={extraTooltipFields} />} />
          <Legend />

          {/* Auto-loop all bars */}
          {barKeys.map((bar) => (
            <Bar
              key={bar.key}
              dataKey={bar.key}
              fill={bar.color}
              name={bar.name}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartOverview;
