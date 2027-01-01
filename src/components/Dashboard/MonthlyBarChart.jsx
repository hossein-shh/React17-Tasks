import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatNumber } from "../../utils/formatNumber.js";
import { formatCompact } from "../../utils/dashboardStats.js";

const NAMES = { income: "درآمد", expense: "هزینه" };

// نمودار میله ای درآمد و هزینه هر ماه
function MonthlyBarChart({ data }) {
  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          {/* برای راست چین بودن، ماه ها از راست به چپ و محور عمودی سمت راست */}
          <XAxis
            dataKey="label"
            reversed
            interval={0}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            orientation="right"
            width={80}
            tickFormatter={formatCompact}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value, name) => [
              `${formatNumber(value)} تومان`,
              NAMES[name],
            ]}
            contentStyle={{ direction: "rtl", borderRadius: 8 }}
          />
          <Legend formatter={(name) => NAMES[name]} />
          <Bar
            dataKey="income"
            fill="var(--green)"
            radius={[4, 4, 0, 0]}
            maxBarSize={48}
          />
          <Bar
            dataKey="expense"
            fill="var(--red)"
            radius={[4, 4, 0, 0]}
            maxBarSize={48}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyBarChart;
