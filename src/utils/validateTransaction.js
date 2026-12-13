export const MAX_AMOUNT = 999999999999999;
export const MAX_DESCRIPTION_LENGTH = 50;

function validateDate(date) {
  const match = /^(\d{4})\/(\d{2})\/(\d{2})$/.exec(date);

  if (!match) {
    return "تاریخ را به شکل 1404/06/31 وارد کنید";
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const maxDay = month <= 6 ? 31 : 30;

  if (year < 1300 || year > 1500 || month < 1 || month > 12) {
    return "تاریخ واردشده معتبر نیست";
  }

  if (day < 1 || day > maxDay) {
    return "روز واردشده برای این ماه معتبر نیست";
  }

  return "";
}

function validateAmount(amount) {
  if (amount === "") {
    return "مبلغ را وارد کنید";
  }

  const number = Number(amount);

  if (!Number.isInteger(number) || number <= 0) {
    return "مبلغ باید یک عدد صحیح و بزرگ‌تر از صفر باشد";
  }

  if (number > MAX_AMOUNT) {
    return "مبلغ نباید بیشتر از 12 رقم باشد";
  }

  return "";
}

function validateDescription(description) {
  const text = description.trim();

  if (text === "") {
    return "شرح را وارد کنید";
  }

  if (text.length > MAX_DESCRIPTION_LENGTH) {
    return `شرح نباید بیشتر از ${MAX_DESCRIPTION_LENGTH} کاراکتر باشد`;
  }

  return "";
}

export function validateTransaction({ date, amount, type, description }) {
  const errors = {};

  const dateError = validateDate(date);
  const amountError = validateAmount(amount);
  const descriptionError = validateDescription(description);

  if (dateError) {
    errors.date = dateError;
  }

  if (amountError) {
    errors.amount = amountError;
  }

  if (type !== "income" && type !== "expense") {
    errors.type = "نوع تراکنش معتبر نیست";
  }

  if (descriptionError) {
    errors.description = descriptionError;
  }

  return errors;
}
