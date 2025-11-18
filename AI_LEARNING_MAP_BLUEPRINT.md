# AI 學習知識圖譜專案規劃

基於高中數學知識圖譜的成功架構，為 AI 學習領域打造互動式知識地圖。

---

## 📋 專案資訊

**專案名稱：** AI Learning Map  
**Repository：** `AI_Learning_Map`  
**目標受眾：** AI/ML 初學者至進階學習者  
**技術架構：** 沿用高中數學圖譜的成熟技術棧

---

## 🎯 專案目標

建立一個互動式 AI/ML 學習路徑圖，幫助學習者：
- 🗺️ 清楚看到 AI 領域的完整知識架構
- 🔗 理解各觀念之間的依賴關係
- 📚 找到適合的學習起點
- 🎯 追蹤學習進度

---

## 📚 知識圖譜規劃

### 第一階段：機器學習基礎篇 (ml-basics.json)

#### **1. 基礎層 (Level 1)**
```
數學基礎
├─ 1.1 線性代數基礎
│   ├─ 1.1.1 向量與矩陣
│   ├─ 1.1.2 矩陣運算
│   ├─ 1.1.3 特徵值與特徵向量
│   └─ 1.1.4 線性變換
│
├─ 1.2 微積分基礎
│   ├─ 1.2.1 導數與梯度
│   ├─ 1.2.2 偏微分
│   ├─ 1.2.3 鏈式法則
│   └─ 1.2.4 泰勒展開
│
└─ 1.3 機率統計基礎
    ├─ 1.3.1 機率基本概念
    ├─ 1.3.2 條件機率與貝氏定理
    ├─ 1.3.3 機率分佈 (常態、伯努利、多項式)
    ├─ 1.3.4 期望值與變異數
    └─ 1.3.5 最大概似估計 (MLE)
```

#### **2. 核心概念層 (Level 2)**
```
機器學習核心
├─ 2.1 學習範式
│   ├─ 2.1.1 監督式學習
│   ├─ 2.1.2 非監督式學習
│   ├─ 2.1.3 強化學習
│   └─ 2.1.4 半監督學習
│
├─ 2.2 基本概念
│   ├─ 2.2.1 特徵工程
│   ├─ 2.2.2 訓練/驗證/測試集
│   ├─ 2.2.3 過擬合與欠擬合
│   ├─ 2.2.4 偏差-方差權衡
│   └─ 2.2.5 交叉驗證
│
└─ 2.3 損失函數與優化
    ├─ 2.3.1 損失函數類型
    ├─ 2.3.2 梯度下降法
    ├─ 2.3.3 隨機梯度下降 (SGD)
    └─ 2.3.4 學習率調整
```

#### **3. 演算法層 (Level 3)**
```
經典機器學習演算法
├─ 3.1 線性模型
│   ├─ 3.1.1 線性回歸
│   ├─ 3.1.2 邏輯回歸
│   ├─ 3.1.3 Ridge & Lasso 回歸
│   └─ 3.1.4 正則化技術
│
├─ 3.2 樹模型
│   ├─ 3.2.1 決策樹
│   ├─ 3.2.2 隨機森林
│   ├─ 3.2.3 梯度提升樹 (GBDT)
│   └─ 3.2.4 XGBoost / LightGBM
│
├─ 3.3 支持向量機
│   ├─ 3.3.1 SVM 基本概念
│   ├─ 3.3.2 核技巧 (Kernel Trick)
│   └─ 3.3.3 軟邊界 SVM
│
├─ 3.4 聚類演算法
│   ├─ 3.4.1 K-means
│   ├─ 3.4.2 階層式聚類
│   └─ 3.4.3 DBSCAN
│
└─ 3.5 降維技術
    ├─ 3.5.1 主成分分析 (PCA)
    ├─ 3.5.2 t-SNE
    └─ 3.5.3 自編碼器 (Autoencoder)
```

#### **4. 評估與應用層 (Level 4)**
```
模型評估與應用
├─ 4.1 分類評估指標
│   ├─ 4.1.1 準確率、精確率、召回率
│   ├─ 4.1.2 F1-Score
│   ├─ 4.1.3 ROC 曲線與 AUC
│   └─ 4.1.4 混淆矩陣
│
├─ 4.2 回歸評估指標
│   ├─ 4.2.1 均方誤差 (MSE)
│   ├─ 4.2.2 平均絕對誤差 (MAE)
│   └─ 4.2.3 R² 決定係數
│
├─ 4.3 模型選擇與調優
│   ├─ 4.3.1 超參數調整
│   ├─ 4.3.2 網格搜索
│   └─ 4.3.3 貝氏優化
│
└─ 4.4 實務應用
    ├─ 4.4.1 特徵選擇
    ├─ 4.4.2 不平衡數據處理
    ├─ 4.4.3 模型集成 (Ensemble)
    └─ 4.4.4 模型解釋性 (SHAP, LIME)
```

---

### 第二階段：深度學習篇 (deep-learning.json)

#### **1. 神經網路基礎**
```
├─ 感知器
├─ 多層感知器 (MLP)
├─ 激活函數 (ReLU, Sigmoid, Tanh, Softmax)
├─ 前向傳播
├─ 反向傳播
├─ 損失函數 (Cross-Entropy, MSE)
└─ 優化器 (SGD, Adam, RMSprop)
```

#### **2. 訓練技巧**
```
├─ Batch Normalization
├─ Dropout
├─ 學習率調度
├─ 資料增強
├─ 權重初始化
└─ 梯度裁剪
```

#### **3. 常見架構**
```
├─ 卷積神經網路 (CNN)
│   ├─ 卷積層、池化層
│   ├─ 經典架構 (VGG, ResNet, Inception)
│   └─ 應用：圖像分類、物件偵測、語義分割
│
├─ 循環神經網路 (RNN)
│   ├─ LSTM / GRU
│   ├─ 雙向 RNN
│   └─ 應用：序列預測、時間序列
│
└─ Transformer
    ├─ Self-Attention 機制
    ├─ Multi-Head Attention
    ├─ Positional Encoding
    └─ 應用：NLP、Vision Transformer
```

#### **4. 進階主題**
```
├─ 生成模型
│   ├─ VAE (變分自編碼器)
│   ├─ GAN (生成對抗網路)
│   └─ Diffusion Models
│
├─ 遷移學習與微調
├─ 多任務學習
└─ 元學習 (Meta-Learning)
```

---

### 第三階段：應用領域篇

#### **NLP 自然語言處理 (nlp.json)**
```
├─ 文本預處理
├─ 詞嵌入 (Word2Vec, GloVe, FastText)
├─ BERT / GPT 系列
├─ 應用：文本分類、命名實體識別、機器翻譯
└─ 大型語言模型 (LLM)
```

#### **Computer Vision 電腦視覺 (cv.json)**
```
├─ 圖像分類
├─ 物件偵測 (YOLO, R-CNN 系列)
├─ 語義分割
├─ 人臉識別
└─ 圖像生成
```

#### **Reinforcement Learning 強化學習 (rl.json)**
```
├─ 馬可夫決策過程 (MDP)
├─ Q-Learning
├─ Policy Gradient
├─ Actor-Critic
└─ 深度強化學習 (DQN, PPO)
```

---

## 🛠️ 技術棧

### **前端架構（與數學圖譜一致）**
```javascript
{
  "framework": "Next.js 14+",
  "language": "TypeScript",
  "visualization": "Cytoscape.js",
  "styling": "Tailwind CSS",
  "ui-components": "shadcn/ui",
  "state-management": "Zustand"
}
```

### **資料結構**
```typescript
// types/index.ts
interface AIConceptNode {
  id: string;
  name: string;
  description: string;
  category: '數學基礎' | '核心概念' | '演算法層' | '應用層';
  level: 1 | 2 | 3 | 4;
  prerequisites: string[];      // 前置觀念
  related: string[];            // 相關觀念
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  resources?: {                 // 學習資源（新增）
    articles?: string[];
    videos?: string[];
    papers?: string[];
    code?: string[];
  };
  examples?: string[];          // 程式碼範例
}
```

### **專案結構**
```
AI_Learning_Map/
├── app/                        # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/                 # React 組件
│   ├── ConceptMap.tsx         # 主地圖組件
│   ├── NodePanel.tsx          # 節點詳細資訊
│   ├── LearningPath.tsx       # 學習路徑建議（新增）
│   ├── ResourceLinks.tsx      # 學習資源連結（新增）
│   └── Header.tsx
│
├── data/                       # 知識圖譜資料
│   ├── ml-basics.json         # 機器學習基礎
│   ├── deep-learning.json     # 深度學習
│   ├── nlp.json               # 自然語言處理
│   ├── cv.json                # 電腦視覺
│   └── rl.json                # 強化學習
│
├── types/                      # TypeScript 型別
│   └── index.ts
│
├── utils/                      # 工具函數
│   ├── pathfinder.ts          # 學習路徑演算法（新增）
│   └── dataLoader.ts
│
├── public/                     # 靜態資源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

---

## 🎨 視覺化設計

### **顏色編碼**
```javascript
const levelColors = {
  1: '#10b981',  // 綠色 - 數學基礎
  2: '#3b82f6',  // 藍色 - 核心概念
  3: '#f59e0b',  // 橘色 - 演算法層
  4: '#ef4444'   // 紅色 - 應用層
}

const difficultyBadge = {
  beginner: '🟢 初級',
  intermediate: '🟡 中級',
  advanced: '🔴 進階'
}
```

### **節點樣式**
- **實線邊框**：必修觀念
- **虛線邊框**：選修/進階主題
- **粗箭頭**：強依賴（prerequisite）
- **細虛線**：弱依賴（related）

### **互動功能**
1. **點擊節點**：顯示詳細說明、學習資源
2. **學習路徑模式**：高亮從基礎到目標的學習路徑
3. **篩選功能**：按難度、主題、領域篩選
4. **搜尋功能**：快速定位觀念
5. **進度追蹤**：標記已學習的觀念（使用 localStorage）

---

## 🚀 部署方案

### **主要部署平台：Vercel**

#### **設定檔：vercel.json**
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": "out",
  "regions": ["hnd1"]
}
```

#### **環境變數（如需要）**
```env
NEXT_PUBLIC_SITE_URL=https://ai-learning-map.vercel.app
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  # Google Analytics
```

### **部署步驟**

1. **推送到 GitHub**
```bash
git init
git add .
git commit -m "Initial commit: AI Learning Map"
git remote add origin https://github.com/stevenhaung7/AI_Learning_Map.git
git push -u origin main
```

2. **連接 Vercel**
- 前往 https://vercel.com
- Import GitHub repository
- 自動偵測 Next.js
- 點擊 Deploy

3. **自訂網域（選用）**
- 在 Vercel 專案設定中添加 custom domain
- 例如：`ai.yourdomain.com`

### **替代部署選項**

#### **Netlify**
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "out"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### **GitHub Pages**
```bash
npm run build
# 將 out/ 資料夾內容部署到 gh-pages 分支
```

---

## 📦 套件安裝

### **package.json**
```json
{
  "name": "ai-learning-map",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "next": "^14.2.0",
    "cytoscape": "^3.30.0",
    "cytoscape-cola": "^2.5.1",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/node": "^20.12.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@types/cytoscape": "^3.21.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.0"
  }
}
```

---

## 🎯 開發路線圖

### **Phase 1: MVP (2-3 週)**
- [ ] 建立專案基礎架構
- [ ] 完成機器學習基礎資料 (ml-basics.json)
- [ ] 實作基本視覺化功能
- [ ] 部署到 Vercel

### **Phase 2: 核心功能 (3-4 週)**
- [ ] 新增深度學習篇 (deep-learning.json)
- [ ] 實作學習路徑推薦功能
- [ ] 加入學習資源連結
- [ ] 實作進度追蹤功能

### **Phase 3: 擴展應用 (4-6 週)**
- [ ] 新增 NLP、CV、RL 專題
- [ ] 實作搜尋與篩選功能
- [ ] 加入程式碼範例
- [ ] 多語言支援（中英文）

### **Phase 4: 社群功能 (未來)**
- [ ] 使用者帳號系統
- [ ] 學習進度雲端同步
- [ ] 社群學習路徑分享
- [ ] 題目練習系統

---

## 📊 與數學圖譜的差異

| 特性 | 數學圖譜 | AI 圖譜 |
|------|----------|---------|
| 觀念數量 | 78+ 節點 | 預計 150+ 節點 |
| 層級架構 | 4 層 | 4 層（相同） |
| 難度標記 | 無 | 有（初/中/進階）|
| 學習資源 | 預留 | 實作（文章/影片/論文）|
| 程式碼範例 | 無 | 有 |
| 進度追蹤 | 無 | 有 |
| 跨學科標記 | 有（物理等）| 有（數學/工程/應用）|

---

## 🔗 學習資源整合

### **推薦資源類型**
1. **官方文件**：TensorFlow, PyTorch, Scikit-learn
2. **線上課程**：Coursera, fast.ai, deeplearning.ai
3. **論文**：重要的經典論文（arXiv 連結）
4. **程式碼**：GitHub repositories, Kaggle notebooks
5. **文章**：Medium, Towards Data Science

### **範例資料結構**
```json
{
  "id": "3.1.1",
  "name": "線性回歸",
  "resources": {
    "articles": [
      "https://towardsdatascience.com/linear-regression-explained",
      "https://machinelearningmastery.com/linear-regression-tutorial"
    ],
    "videos": [
      "https://youtube.com/watch?v=xxxxx"
    ],
    "papers": [
      "https://arxiv.org/abs/xxxxx"
    ],
    "code": [
      "https://github.com/scikit-learn/scikit-learn/blob/main/sklearn/linear_model/_base.py",
      "https://www.kaggle.com/code/linear-regression-tutorial"
    ]
  }
}
```

---

## 🎓 使用情境

### **情境 1：初學者找學習路徑**
1. 進入地圖，看到整體架構
2. 點擊「我想學深度學習」
3. 系統高亮必要的前置觀念路徑
4. 按順序學習，標記進度

### **情境 2：有基礎者快速定位**
1. 使用搜尋功能找「Transformer」
2. 查看前置觀念是否都懂
3. 點擊不熟悉的觀念複習
4. 查看相關學習資源

### **情境 3：教師課程規劃**
1. 查看完整知識架構
2. 選擇適合學生程度的主題
3. 匯出學習路徑
4. 分享給學生

---

## 🚧 注意事項

### **資料維護**
- AI 領域快速發展，需要定期更新
- 新技術加入時需考慮依賴關係
- 保持與主流框架（TensorFlow, PyTorch）同步

### **效能優化**
- 節點數量可能達 150+，需優化渲染
- 考慮使用虛擬化技術
- 大圖可分主題切換（ML / DL / NLP 等）

### **使用者體驗**
- 提供「新手模式」簡化版地圖
- 加入導覽教學（Onboarding）
- 支援手機/平板瀏覽

---

## 📝 初始化指令

```bash
# 建立新專案資料夾
mkdir AI_Learning_Map
cd AI_Learning_Map

# 初始化 Next.js
npx create-next-app@latest . --typescript --tailwind --app

# 安裝依賴
npm install cytoscape cytoscape-cola zustand
npm install --save-dev @types/cytoscape

# 複製數學圖譜的架構
# (手動從 SeniorHighSchool_Math_Map 複製 components/ 和調整)

# 初始化 Git
git init
git add .
git commit -m "Initial commit: AI Learning Map"

# 連接 GitHub
git remote add origin https://github.com/stevenhaung7/AI_Learning_Map.git
git push -u origin main
```

---

## 🎁 額外功能建議

### **未來可加入的功能**
1. **學習時間估計**：每個觀念預估學習時間
2. **相關職位**：這個觀念在哪些工作中會用到
3. **難度評分**：社群投票觀念難度
4. **討論區**：每個觀念下方可留言討論
5. **測驗系統**：檢測是否真正理解
6. **學習筆記**：在平台上記錄學習心得
7. **AI 推薦**：根據學習歷程推薦下一步

---

## 📧 聯絡與貢獻

- GitHub Issues: 回報問題或建議新功能
- Pull Requests: 歡迎貢獻新觀念或修正錯誤
- Discussions: 討論 AI 學習路徑

---

## 📄 授權

MIT License

---

## 🎯 立即開始

準備好了嗎？

1. 建立新資料夾 `AI_Learning_Map`
2. 複製這份規劃文件
3. 開始建構第一個觀念圖譜：`ml-basics.json`
4. 複用數學圖譜的視覺化元件
5. 部署上線，開始幫助更多 AI 學習者！

**預計完成時間：**
- MVP: 2-3 週
- 完整版: 2-3 個月
- 持續演進: 長期維護

祝您專案順利！🚀
