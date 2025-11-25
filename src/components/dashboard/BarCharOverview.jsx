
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

const BarChartOverview = ({
  title = "Bar Chart",
  data = [],
  xAxisKey,
  barKeys = [], // [{ key: "income", color: "#3b82f6", name: "Income" }]
  barSize = 35,
}) => {
  return (
    <div className="w-full bg-white p-4 rounded-xl shadow">
      {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barSize={barSize}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisKey} />
          <YAxis />
          <Tooltip />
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
