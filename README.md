# 🤖 AI Learning Map

互動式機器學習知識圖譜 - 使用 Next.js 和 Cytoscape.js 建立的視覺化學習路徑工具

![Next.js](https://img.shields.io/badge/Next.js-16.0.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)
![Cytoscape.js](https://img.shields.io/badge/Cytoscape.js-3.33.1-yellow)

## ✨ 特色功能

- 📊 **57 個 ML 核心概念**：涵蓋數學基礎、核心概念、演算法層、評估應用四大層級
- 🎨 **互動式知識圖譜**：使用 Cytoscape.js 呈現節點與連結關係
- 🔍 **全景導覽**：Minimap 幫助快速定位與跳轉
- 🌈 **科技新潮風格**：深色主題搭配漸層色彩與玻璃擬態效果
- 🔗 **智能連結**：點擊前置依賴與相關概念直接跳轉
- 📱 **響應式設計**：支援桌面與行動裝置

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 啟動開發伺服器

```bash
npm run dev
```

開啟瀏覽器訪問 [http://localhost:3000](http://localhost:3000)

### 建置生產版本

```bash
npm run build
npm start
```

## 📂 專案結構

```
AI_Learning_Map/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 主頁面
│   ├── layout.tsx         # 根佈局
│   └── globals.css        # 全域樣式
├── components/            # React 元件
│   ├── ConceptMap.tsx     # Cytoscape 圖譜元件
│   └── NodePanel.tsx      # 節點詳情面板
├── data/                  # JSON 資料檔
│   ├── ml-basics.json     # 完整知識圖譜
│   └── ml-basics-level*.json  # 各層級資料
├── types/                 # TypeScript 型別定義
└── scripts/              # 工具腳本
```

## 🎯 資料結構

知識圖譜分為四層：

1. **Level 1 - 數學基礎** 🟢：線性代數、微積分、機率統計
2. **Level 2 - 核心概念** 🔵：學習範式、損失函數、優化方法
3. **Level 3 - 演算法層** 🟠：線性模型、樹模型、SVM、聚類等
4. **Level 4 - 評估應用** 🔴：評估指標、超參數調整、實際應用

## 🛠️ 技術棧

- **框架**: Next.js 16.0.3 (App Router + Turbopack)
- **語言**: TypeScript 5.9.3
- **樣式**: Tailwind CSS v4
- **圖形**: Cytoscape.js 3.33.1 + cytoscape-cola
- **狀態管理**: Zustand 5.0.8

## 📊 資料來源

知識圖譜資料基於 `AI_LEARNING_MAP_BLUEPRINT.md` 規劃文件建立，包含：
- 57 個核心概念節點
- 118 條連結關係
- 完整的學習資源連結

## 🌐 部署

### Vercel (推薦)

1. 推送程式碼到 GitHub
2. 在 [Vercel](https://vercel.com) 匯入專案
3. 自動部署完成

### GitHub Pages

```bash
npm run build
# 將 out/ 目錄部署到 GitHub Pages
```

## 📝 授權

MIT License

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

## 📧 聯絡

如有問題或建議，歡迎開 Issue 討論。
