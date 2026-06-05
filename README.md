# 瑞柒民宿官方網站

使用 React、Vite 與 Tailwind CSS 建立的響應式單頁官方網站。

## 訂房功能

- 三間四人房選擇
- 房型名稱：壹福、貳寶、參圓
- 入住與退房日期驗證
- 定價 NT$4,000；一般平日 8 折
- 2026 特定國定假日加價 15%，春節旺日加價 20%
- 住宿晚數、總額與 30% 訂金摘要
- 旅客聯絡資料與住宿備註
- 訂房需求送出與訂單編號確認畫面

目前為前端預訂流程，尚未串接資料庫、房況 API、Email 通知或金流。

## 啟動專案

```bash
npm install
npm run dev
```

## 建置正式版本

```bash
npm run build
npm run preview
```

## 後續替換項目

- 已加入 Google Maps 可公開取得的商家精選外觀照片
- 將房型圖片 placeholder 換成壹福、貳寶、參圓實際房內照片
- 補上聯絡電話、LINE 連結與正式訂房網址
- Google Maps 已連結至瑞柒民宿正式地點
- 將 `/og-placeholder.jpg` 換成正式社群分享圖片
