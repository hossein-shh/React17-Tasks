export const ALL_MONTHS = "all";

const MONTH_NAMES = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

// کلید ماه از تاریخ: "1404/06/31" -> "1404/06"
export function getMonthKey(date) {
  return date.slice(0, 7);
}

// عنوان فارسی ماه: "1404/06" -> "شهریور 1404"
export function getMonthLabel(monthKey) {
  const [year, month] = monthKey.split("/");
  return `${MONTH_NAMES[Number(month) - 1]} ${year}`;
}

// مجموع درآمد، هزینه و تراز با reduce
export function summarize(transactions) {
  const totals = transactions.reduce(
    (sum, item) => ({
      income: sum.income + (item.income ?? 0),
      expense: sum.expense + (item.expense ?? 0),
    }),
    { income: 0, expense: 0 },
  );

  return { ...totals, balance: totals.income - totals.expense };
}

// فیلتر تراکنش های یک ماه (یا همه تراکنش ها)
export function filterByMonth(transactions, monthKey) {
  if (monthKey === ALL_MONTHS) {
    return transactions;
  }

  return transactions.filter((item) => getMonthKey(item.date) === monthKey);
}

// لیست ماه هایی که تراکنش دارند، مرتب شده از قدیمی به جدید
export function getMonthKeys(transactions) {
  const keys = new Set(transactions.map((item) => getMonthKey(item.date)));
  return [...keys].sort();
}

// داده نمودار میله ای: درآمد و هزینه هر ماه
export function getMonthlyData(transactions) {
  return getMonthKeys(transactions).map((monthKey) => {
    const { income, expense } = summarize(
      filterByMonth(transactions, monthKey),
    );
    return { monthKey, label: getMonthLabel(monthKey), income, expense };
  });
}

// عدد کوتاه شده برای محور نمودار
export function formatCompact(number) {
  if (number >= 1e9) {
    return `${+(number / 1e9).toFixed(1)} میلیارد`;
  }
  if (number >= 1e6) {
    return `${+(number / 1e6).toFixed(1)} میلیون`;
  }
  if (number >= 1e3) {
    return `${+(number / 1e3).toFixed(1)} هزار`;
  }
  return String(number);
}
