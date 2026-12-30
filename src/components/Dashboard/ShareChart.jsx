import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { formatNumber } from "../../utils/formatNumber.js";

const COLORS = ["#3ebd93", "#ef4e4e"];

// نمودار دایره ای سهم درآمد و هزینه
function ShareChart({ income, expense }) {
  const data = [
    { name: "درآمد", value: income },
    { name: "هزینه", value: expense },
  ];

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="55%"
            outerRadius="85%"
            paddingAngle={2}
            stroke="none"
          >
            {data.map((item, index) => (
              <Cell key={item.name} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${formatNumber(value)} تومان`}
            contentStyle={{ direction: "rtl", borderRadius: 8 }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ShareChart;
