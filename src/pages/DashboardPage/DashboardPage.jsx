import { useCallback, useContext, useMemo, useState } from "react";

import MonthlyBarChart from "../../components/Dashboard/MonthlyBarChart.jsx";
import ShareChart from "../../components/Dashboard/ShareChart.jsx";
import SummaryCards from "../../components/Dashboard/SummaryCards.jsx";
import { InfoIcon } from "../../components/Icons/Icons.jsx";
import { TransactionContext } from "../../context/TransactionContext.js";
import {
  ALL_MONTHS,
  filterByMonth,
  getMonthKeys,
  getMonthLabel,
  getMonthlyData,
  summarize,
} from "../../utils/dashboardStats.js";
import "../../components/Dashboard/Dashboard.css";

function DashboardPage() {
  // خواندن تراکنش ها از context
  const { state } = useContext(TransactionContext);
  const [selectedMonth, setSelectedMonth] = useState(ALL_MONTHS);

  // محاسبات فقط وقتی تراکنش ها عوض شوند دوباره انجام می شوند
  const monthKeys = useMemo(() => getMonthKeys(state), [state]);
  const monthlyData = useMemo(() => getMonthlyData(state), [state]);

  // اگر ماه انتخاب شده دیگر تراکنشی نداشته باشد (مثلا بعد از حذف) به همه ماه ها برمی گردیم
  const activeMonth = monthKeys.includes(selectedMonth)
    ? selectedMonth
    : ALL_MONTHS;

  const summary = useMemo(
    () => summarize(filterByMonth(state, activeMonth)),
    [state, activeMonth],
  );

  const handleMonthChange = useCallback((event) => {
    setSelectedMonth(event.target.value);
  }, []);

  // رندر شرطی: بدون تراکنش به جای نمودار پیام نشان می دهیم
  if (state.length === 0) {
    return (
      <div className="card dashboard-card">
        <h2 className="title">داشبورد</h2>
        <div className="empty">
          <InfoIcon />
          <p>برای دیدن نمودارها ابتدا از بخش هزینه‌ها تراکنش اضافه کنید</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card dashboard-card">
      <div className="dashboard-top">
        <h2 className="title">داشبورد</h2>

        <label className="month-filter">
          بازه:
          <select value={activeMonth} onChange={handleMonthChange}>
            <option value={ALL_MONTHS}>همهٔ ماه‌ها</option>
            {monthKeys.map((key) => (
              <option key={key} value={key}>
                {getMonthLabel(key)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <SummaryCards {...summary} />

      <div className="charts">
        <section className="chart-section">
          <h3 className="chart-title">درآمد و هزینهٔ ماهانه</h3>
          <MonthlyBarChart data={monthlyData} />
        </section>

        <section className="chart-section">
          <h3 className="chart-title">سهم درآمد و هزینه</h3>
          {summary.income + summary.expense > 0 && (
            <ShareChart income={summary.income} expense={summary.expense} />
          )}
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
