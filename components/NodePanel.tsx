'use client';

import type { AIConceptNode } from '@/types';

interface NodePanelProps {
  node: AIConceptNode | null;
  onClose: () => void;
  onNodeNavigate: (nodeId: string) => void;
  allNodes: AIConceptNode[];
}

const difficultyColors = {
  beginner: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  intermediate: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-amber-300 border border-amber-500/30',
  advanced: 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-rose-300 border border-rose-500/30',
};

const difficultyLabels = {
  beginner: '🟢 初級',
  intermediate: '🟡 中級',
  advanced: '🔴 進階',
};

export default function NodePanel({ node, onClose, onNodeNavigate, allNodes }: NodePanelProps) {
  if (!node) return null;

  // 將節點 ID 轉換為繁體中文名稱
  const getNodeName = (nodeId: string): string => {
    const targetNode = allNodes.find((n: AIConceptNode) => n.id === nodeId);
    return targetNode ? targetNode.name : nodeId;
  };

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-gradient-to-b from-slate-900 to-slate-800 shadow-2xl overflow-y-auto border-l border-purple-500/30 z-50">
      <div className="p-6">
        {/* 標題區 */}
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{node.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-cyan-400 text-2xl transition-colors"
          >
            ×
          </button>
        </div>

        {/* 標籤區 */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[node.difficulty]} backdrop-blur-sm`}>
            {difficultyLabels[node.difficulty]}
          </span>
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/30 backdrop-blur-sm">
            Level {node.level}
          </span>
          {node.estimatedTime && (
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-sm">
              ⏱️ {node.estimatedTime}
            </span>
          )}
        </div>

        {/* 描述 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-purple-300 mb-2">📖 說明</h3>
          <p className="text-gray-300 leading-relaxed">{node.description}</p>
        </div>

        {/* 標籤 */}
        {node.tags.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-purple-300 mb-2">🏷️ 標籤</h3>
            <div className="flex flex-wrap gap-2">
              {node.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-slate-800/50 text-gray-300 rounded text-sm border border-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 前置依賴 */}
        {node.prerequisites.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-purple-300 mb-2">
              📋 前置依賴 ({node.prerequisites.length})
            </h3>
            <ul className="space-y-2">
              {node.prerequisites.map((pre, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNodeNavigate(pre)}
                    className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline cursor-pointer text-left w-full flex items-center gap-2 group transition-colors"
                  >
                    <span className="text-gray-500 group-hover:text-cyan-400 transition-colors">→</span>
                    {getNodeName(pre)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 相關概念 */}
        {node.related.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-purple-300 mb-2">
              🔗 相關概念 ({node.related.length})
            </h3>
            <ul className="space-y-2">
              {node.related.map((rel, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNodeNavigate(rel)}
                    className="text-sm text-purple-400 hover:text-purple-300 hover:underline cursor-pointer text-left w-full flex items-center gap-2 group transition-colors"
                  >
                    <span className="text-gray-500 group-hover:text-purple-400 transition-colors">⇄</span>
                    {getNodeName(rel)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 學習資源 */}
        {node.resources && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-purple-300 mb-2">📚 學習資源</h3>
            
            {node.resources.articles && node.resources.articles.length > 0 && (
              <div className="mb-3">
                <h4 className="text-xs font-medium text-cyan-400 mb-1">文章</h4>
                <ul className="space-y-1">
                  {node.resources.articles.map((url, idx) => (
                    <li key={idx}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                      >
                        {url.replace('https://', '')}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {node.resources.code && node.resources.code.length > 0 && (
              <div className="mb-3">
                <h4 className="text-xs font-medium text-cyan-400 mb-1">程式碼範例</h4>
                <ul className="space-y-1">
                  {node.resources.code.map((url, idx) => (
                    <li key={idx}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                      >
                        {url.replace('https://', '')}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {node.resources.papers && node.resources.papers.length > 0 && (
              <div className="mb-3">
                <h4 className="text-xs font-medium text-cyan-400 mb-1">論文</h4>
                <ul className="space-y-1">
                  {node.resources.papers.map((url, idx) => (
                    <li key={idx}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                      >
                        {url.replace('https://', '')}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* 跨學科 */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-purple-300 mb-2">🎓 跨學科領域</h3>
          <p className="text-sm text-gray-300">{node.crossDiscipline}</p>
        </div>
      </div>
    </div>
  );
}
