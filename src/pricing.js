export const BASE_PRICE = 4000;
export const WEEKDAY_DISCOUNT = 0.2;

const holidayRates2026 = {
  "2026-01-01": { rate: 1.15, label: "元旦假期" },
  "2026-02-14": { rate: 1.2, label: "春節旺日" },
  "2026-02-15": { rate: 1.2, label: "春節旺日" },
  "2026-02-16": { rate: 1.2, label: "春節旺日" },
  "2026-02-17": { rate: 1.2, label: "春節旺日" },
  "2026-02-18": { rate: 1.2, label: "春節旺日" },
  "2026-02-19": { rate: 1.2, label: "春節旺日" },
  "2026-02-20": { rate: 1.2, label: "春節旺日" },
  "2026-02-21": { rate: 1.2, label: "春節旺日" },
  "2026-02-22": { rate: 1.2, label: "春節旺日" },
  "2026-02-27": { rate: 1.15, label: "和平紀念日連假" },
  "2026-02-28": { rate: 1.15, label: "和平紀念日連假" },
  "2026-03-01": { rate: 1.15, label: "和平紀念日連假" },
  "2026-04-03": { rate: 1.15, label: "兒童清明連假" },
  "2026-04-04": { rate: 1.15, label: "兒童清明連假" },
  "2026-04-05": { rate: 1.15, label: "兒童清明連假" },
  "2026-04-06": { rate: 1.15, label: "兒童清明連假" },
  "2026-05-01": { rate: 1.15, label: "勞動節連假" },
  "2026-05-02": { rate: 1.15, label: "勞動節連假" },
  "2026-05-03": { rate: 1.15, label: "勞動節連假" },
  "2026-06-19": { rate: 1.15, label: "端午節連假" },
  "2026-06-20": { rate: 1.15, label: "端午節連假" },
  "2026-06-21": { rate: 1.15, label: "端午節連假" },
  "2026-09-25": { rate: 1.15, label: "中秋教師節連假" },
  "2026-09-26": { rate: 1.15, label: "中秋教師節連假" },
  "2026-09-27": { rate: 1.15, label: "中秋教師節連假" },
  "2026-09-28": { rate: 1.15, label: "中秋教師節連假" },
  "2026-10-09": { rate: 1.15, label: "國慶日連假" },
  "2026-10-10": { rate: 1.15, label: "國慶日連假" },
  "2026-10-11": { rate: 1.15, label: "國慶日連假" },
  "2026-10-24": { rate: 1.15, label: "臺灣光復節連假" },
  "2026-10-25": { rate: 1.15, label: "臺灣光復節連假" },
  "2026-10-26": { rate: 1.15, label: "臺灣光復節連假" },
  "2026-12-25": { rate: 1.15, label: "行憲紀念日連假" },
  "2026-12-26": { rate: 1.15, label: "行憲紀念日連假" },
  "2026-12-27": { rate: 1.15, label: "行憲紀念日連假" },
};

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getNightPrice(date) {
  const holiday = holidayRates2026[dateKey(date)];
  if (holiday) {
    return {
      price: Math.round(BASE_PRICE * holiday.rate),
      type: "holiday",
      label: holiday.label,
      adjustment: Math.round((holiday.rate - 1) * 100),
    };
  }

  const day = date.getDay();
  const weekday = day === 0 || (day >= 1 && day <= 4);
  if (weekday) {
    return {
      price: BASE_PRICE * (1 - WEEKDAY_DISCOUNT),
      type: "weekday",
      label: "一般平日優惠",
      adjustment: -20,
    };
  }

  return { price: BASE_PRICE, type: "standard", label: "一般定價", adjustment: 0 };
}
