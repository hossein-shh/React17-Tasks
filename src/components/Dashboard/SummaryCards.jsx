import { formatNumber } from "../../utils/formatNumber.js";

// سه کارت خلاصه: درآمد، هزینه و تراز
function SummaryCards({ income, expense, balance }) {
  const balanceClass = balance >= 0 ? "positive" : "negative";

  return (
    <div className="summary-cards">
      <div className="summary-card">
        <span className="summary-label">مجموع درآمد</span>
        <span className="summary-value positive">{formatNumber(income)}</span>
        <span className="summary-unit">تومان</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">مجموع هزینه</span>
        <span className="summary-value negative">{formatNumber(expense)}</span>
        <span className="summary-unit">تومان</span>
      </div>

      <div className="summary-card">
        <span className="summary-label">تراز نهایی</span>
        <span className={`summary-value ${balanceClass}`}>
          {formatNumber(Math.abs(balance))}
          {balance < 0 && <span className="minus">-</span>}
        </span>
        <span className="summary-unit">تومان</span>
      </div>
    </div>
  );
}

export default SummaryCards;
