# AIIS DIC1 — Damond Tsai（蔡宜達）Personal Portfolio

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live%20Site-147D92?style=flat-square&logo=github)](https://damondtsai.github.io/AIIS_DIC1_personlpage/)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)](./css/style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](./js/script.js)

個人作品集網站（AIIS DIC1 課程作業），呈現 **蔡宜達（Damond Tsai）** 在醫療器材產品開發、醫療器材法規法遵、IT 技術支援與智慧醫療 AI 研究展示上的背景與成果。

- **Live Website (GitHub Pages):** https://damondtsai.github.io/AIIS_DIC1_personlpage/
- **Source Repository:** https://github.com/damondtsai/AIIS_DIC1_personlpage

---

## Website Features

- **Hero Section & Personal Portrait**：展示中英文姓名、專業標語、個人簡介、實際展場個人照片、專案與 GitHub 快速連結，搭配輕量醫療科技動態背景（支援 `prefers-reduced-motion`）。
- **Live Real-Time Clock（Mandatory）**：使用原生 JavaScript 與 `Intl.DateTimeFormat`（`timeZone: 'Asia/Taipei'`、`hourCycle: 'h23'`）每秒自動更新 `HH:mm:ss`、完整日期與星期，不使用寫死的 UTC+8 時間偏移計算，並正確處理跨日 rollover 與行動裝置排版。
- **About Me**：完整呈現繁體中文與英文專業簡介，搭配三大核心理念卡片。
- **Skills Section**：
  1. **Medical Device Regulatory Compliance（醫療器材法規法遵）**
  2. **Medical Device Product Development（醫療器材產品開發）**
  3. **IT Technical Support（IT 技術支援）**
  - 另含 **Currently Exploring（持續探索領域）**：Machine Learning、Computer Vision、Deep Learning、AIoT、Cybersecurity。
- **Featured Project**：**智慧內視鏡影像擴充學習系統（Intelligent Endoscopic Imaging and Extended Learning System）**，支援切換「現場展示照片」與「研究海報近照」，並提供可透過鍵盤（含 `ESC`）關閉的無障礙專案詳細視窗（Project Detail Modal）。
- **Transparent Scope Notice**：本網站明確標註精選專案為研究與工程原型展示，未主張未經查證的量測準確率、臨床驗證、醫療認證或法規核准。
- **Contact Section**：提供 Damond Tsai / 蔡宜達的 GitHub 個人頁面與本專案原始碼連結，不虛構電子郵件或電話資訊。
- **Responsive & Accessible**：完整支援桌機、平板與手機版面，含 skip link、鍵盤焦點管理與行動裝置漢堡選單。

---

## Technology Stack

- **HTML5**：語意化標籤與 ARIA 無障礙屬性
- **CSS3**：CSS Custom Properties、Grid / Flexbox 響應式排版、醫療科技藍綠配色系統
- **Vanilla JavaScript (ES6+)**：即時時鐘、IntersectionObserver 滾動進場與導覽高亮、圖片切換、無障礙 Modal、輕量 Canvas 動態粒子連線
- **Image Optimization**：WebP 格式展場裁切照片
- **Hosting**：GitHub Pages（含 `.nojekyll` 確保靜態資源完整輸出）

---

## Project Structure

```text
AIIS_DIC1_personlpage/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── profile.webp
│   ├── project-endoscopy.webp
│   └── poster-endoscopy.webp
├── .nojekyll
└── README.md
```

---

## Local Installation & Preview

本專案為純靜態網站，不需安裝 Node.js 或任何前端框架。

```bash
git clone https://github.com/damondtsai/AIIS_DIC1_personlpage.git
cd AIIS_DIC1_personlpage
```

使用任一靜態伺服器於本機預覽（例如 Python 3）：

```bash
python -m http.server 8000
```

接著在瀏覽器開啟 `http://localhost:8000/` 即可檢視。

---

## GitHub Pages Deployment

1. 前往 GitHub Repository：**https://github.com/damondtsai/AIIS_DIC1_personlpage**
2. 點選 **Settings** → 左側選單 **Pages**
3. 在 **Build and deployment** 區段設定：
   - **Source**：`Deploy from a branch`
   - **Branch**：`main`
   - **Folder**：`/ (root)`
4. 點選 **Save** 並等待部署完成（通常約 1–3 分鐘）
5. 開啟 **https://damondtsai.github.io/AIIS_DIC1_personlpage/** 確認網站可正常瀏覽

---

## Preview Assets

| 個人展示照 | 專案展示現場 | 研究海報近照 |
| :---: | :---: | :---: |
| ![Damond Tsai Profile](./assets/profile.webp) | ![Endoscopy Project Exhibition](./assets/project-endoscopy.webp) | ![Endoscopy Research Poster](./assets/poster-endoscopy.webp) |

---

## Assignment Requirement Checklist

- [x] Personal name（蔡宜達 / Damond Tsai）
- [x] Personal photograph（實際展場照片裁切為 `assets/profile.webp`）
- [x] Personal introduction（中英文雙語簡介）
- [x] At least 3 skills（3 張核心專業能力卡 + 5 個持續探索領域）
- [x] At least 1 finished project（智慧內視鏡影像擴充學習系統 + 互動詳細視窗）
- [x] JavaScript live clock（`Intl.DateTimeFormat`, `Asia/Taipei`, 每秒更新）
- [x] Personalized design（醫療科技深海藍／醫療青／科技藍綠視覺系統）
- [x] Responsive layout（桌機／平板／手機）
- [x] GitHub source repository
- [ ] GitHub Pages deployment（推送後驗證狀態）
