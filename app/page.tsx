'use client';

import { useState } from 'react';
import ConceptMap from '@/components/ConceptMap';
import NodePanel from '@/components/NodePanel';
import type { AIConceptNode, GraphData } from '@/types';
import graphData from '@/data/ml-basics.json';

const data: GraphData = graphData as GraphData;

export default function Home() {
  const [selectedNode, setSelectedNode] = useState<AIConceptNode | null>(null);
  const [showLegend, setShowLegend] = useState(true);

  const handleNodeNavigate = (nodeId: string) => {
    const node = data.nodes.find((n) => n.id === nodeId);
    if (node) {
      setSelectedNode(node);
      // 觸發圖形中的節點選擇
      window.dispatchEvent(new CustomEvent('navigateToNode', { detail: { nodeId } }));
    }
  };

  return (
    <main className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white p-6 shadow-2xl border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">🤖 AI Learning Map</h1>
          <p className="text-purple-200">機器學習知識圖譜 - 互動式學習路徑</p>
          <div className="mt-4 flex gap-4 text-sm">
            <span className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-3 py-1 rounded-lg border border-cyan-400/30 backdrop-blur-sm">
              📊 {data.totalNodes} 個觀念
            </span>
            <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 px-3 py-1 rounded-lg border border-purple-400/30 backdrop-blur-sm">
              🔗 {data.edges.length} 條連結
            </span>
            <span className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-3 py-1 rounded-lg border border-blue-400/30 backdrop-blur-sm">
              📅 {data.lastUpdated}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 relative">
        {/* Graph Visualization */}
        <div className={`h-[calc(100vh-180px)] ${selectedNode ? 'pr-96' : ''} transition-all`}>
          <ConceptMap
            nodes={data.nodes}
            edges={data.edges}
            onNodeClick={setSelectedNode}
          />
        </div>

        {/* Legend */}
        {showLegend && (
          <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-purple-500/30 z-10">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm text-cyan-400">圖例說明</h3>
              <button
                onClick={() => setShowLegend(false)}
                className="text-gray-400 hover:text-cyan-400 transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="font-medium text-purple-300 mb-2">層級顏色</div>
              <div className="flex items-center gap-2 text-gray-300">
                <div className="w-4 h-4 rounded-full bg-level1 shadow-lg shadow-emerald-500/50"></div>
                <span>Level 1 - 數學基礎</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <div className="w-4 h-4 rounded-full bg-level2 shadow-lg shadow-blue-500/50"></div>
                <span>Level 2 - 核心概念</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <div className="w-4 h-4 rounded-full bg-level3 shadow-lg shadow-amber-500/50"></div>
                <span>Level 3 - 演算法層</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <div className="w-4 h-4 rounded-full bg-level4 shadow-lg shadow-red-500/50"></div>
                <span>Level 4 - 評估應用</span>
              </div>
              
              <div className="border-t border-purple-500/30 mt-3 pt-2">
                <div className="font-medium text-purple-300 mb-2">連結類型</div>
                <div className="flex items-center gap-2 text-gray-300">
                  <div className="w-8 h-0.5 bg-purple-400 shadow-lg shadow-purple-500/50"></div>
                  <span>前置依賴 (實線)</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <div className="w-8 h-0.5 bg-emerald-400 border-dashed border-t-2"></div>
                  <span>相關概念 (虛線)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {!showLegend && (
          <button
            onClick={() => setShowLegend(true)}
            className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-2xl border border-purple-500/30 text-sm font-medium text-cyan-400 hover:bg-slate-800/90 transition-colors z-10"
          >
            顯示圖例
          </button>
        )}

        {/* Node Detail Panel */}
        <NodePanel
          node={selectedNode}
          onClose={() => setSelectedNode(null)}
          onNodeNavigate={handleNodeNavigate}
          allNodes={data.nodes}
        />
      </div>

      {/* Instructions */}
      <footer className="bg-slate-900 border-t border-purple-500/30 p-4 text-center text-sm text-purple-300">
        💡 點擊節點查看詳細資訊 | 拖曳移動視圖 | 滾輪縮放
      </footer>
    </main>
  );
}
