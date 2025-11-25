// LineChartComponent.jsx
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

const LineChartOverview = ({ data }) => {
  return (
    <div className="w-full bg-white p-4 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Income & Expense Trend</h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="income"
            stroke="#2563eb"
            strokeWidth={3}
            name="Income"
          />

          <Line
            type="monotone"
            dataKey="expense"
            stroke="#059669"
            strokeWidth={3}
            name="Expense"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartOverview;
