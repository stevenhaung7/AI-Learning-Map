/**
 * 合併分層 JSON 檔案為完整的 ml-basics.json
 * 使用方式: node scripts/merge-json.js
 */

const fs = require('fs');
const path = require('path');

// 讀取四層資料
const level1 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/ml-basics-level1.json'), 'utf8'));
const level2 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/ml-basics-level2.json'), 'utf8'));
const level3 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/ml-basics-level3.json'), 'utf8'));
const level4 = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/ml-basics-level4.json'), 'utf8'));

// 合併資料
const mergedData = {
  name: "機器學習基礎知識圖譜",
  description: "完整的機器學習基礎知識圖譜，包含數學基礎、核心概念、演算法層、評估與應用四個層級",
  version: "1.0.0",
  lastUpdated: "2025-11-19",
  totalLevels: 4,
  totalNodes: level1.nodes.length + level2.nodes.length + level3.nodes.length + level4.nodes.length,
  
  // 合併所有節點
  nodes: [
    ...level1.nodes,
    ...level2.nodes,
    ...level3.nodes,
    ...level4.nodes
  ],
  
  // 合併所有邊
  edges: [
    ...level1.edges,
    ...level2.edges,
    ...level3.edges,
    ...level4.edges
  ],
  
  // 統計資訊
  statistics: {
    level1: {
      name: "數學基礎",
      nodeCount: level1.nodes.length,
      categories: ["線性代數", "微積分", "機率統計"]
    },
    level2: {
      name: "核心概念",
      nodeCount: level2.nodes.length,
      categories: ["學習範式", "基本概念", "損失函數與優化"]
    },
    level3: {
      name: "演算法層",
      nodeCount: level3.nodes.length,
      categories: ["線性模型", "樹模型", "SVM", "聚類", "降維"]
    },
    level4: {
      name: "評估與應用",
      nodeCount: level4.nodes.length,
      categories: ["分類評估", "回歸評估", "模型調優", "實務應用"]
    }
  },
  
  metadata: {
    author: "AI Learning Map Project",
    license: "MIT",
    repository: "https://github.com/stevenhaung7/AI_Learning_Map"
  }
};

// 寫入合併後的檔案
const outputPath = path.join(__dirname, '../data/ml-basics.json');
fs.writeFileSync(outputPath, JSON.stringify(mergedData, null, 2), 'utf8');

console.log('✅ 合併完成！');
console.log(`📊 總節點數: ${mergedData.totalNodes}`);
console.log(`🔗 總連結數: ${mergedData.edges.length}`);
console.log(`📁 輸出位置: ${outputPath}`);
