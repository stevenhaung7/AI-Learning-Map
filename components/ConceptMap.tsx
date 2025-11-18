'use client';

import { useEffect, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import cola from 'cytoscape-cola';
import type { AIConceptNode } from '@/types';

cytoscape.use(cola);

interface ConceptMapProps {
  nodes: AIConceptNode[];
  edges: any[];
  onNodeClick: (node: AIConceptNode) => void;
}

interface MinimapProps {
  cyInstance: cytoscape.Core | null;
}

// Minimap 組件
function Minimap({ cyInstance }: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!cyInstance || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateMinimap = () => {
      const extent = cyInstance.elements().boundingBox();
      const viewportBounds = cyInstance.extent();
      
      // 清空畫布
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 計算縮放比例
      const scaleX = canvas.width / extent.w;
      const scaleY = canvas.height / extent.h;
      const scale = Math.min(scaleX, scaleY) * 0.9;
      
      const offsetX = (canvas.width - extent.w * scale) / 2;
      const offsetY = (canvas.height - extent.h * scale) / 2;
      
      // 繪製節點
      cyInstance.nodes().forEach((node: any) => {
        const pos = node.position();
        const x = (pos.x - extent.x1) * scale + offsetX;
        const y = (pos.y - extent.y1) * scale + offsetY;
        
        const level = node.data('level');
        const colors: Record<number, string> = {
          1: '#10b981',
          2: '#3b82f6',
          3: '#f59e0b',
          4: '#ef4444',
        };
        
        ctx.fillStyle = colors[level] || '#6b7280';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
      });
      
      // 繪製視窗範圍
      const vpX = (viewportBounds.x1 - extent.x1) * scale + offsetX;
      const vpY = (viewportBounds.y1 - extent.y1) * scale + offsetY;
      const vpW = (viewportBounds.x2 - viewportBounds.x1) * scale;
      const vpH = (viewportBounds.y2 - viewportBounds.y1) * scale;
      
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.8)';
      ctx.lineWidth = 2;
      ctx.strokeRect(vpX, vpY, vpW, vpH);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.15)';
      ctx.fillRect(vpX, vpY, vpW, vpH);
    };

    updateMinimap();
    
    // 監聽視窗變化
    cyInstance.on('pan zoom viewport', updateMinimap);
    
    return () => {
      cyInstance.off('pan zoom viewport', updateMinimap);
    };
  }, [cyInstance]);

  return (
    <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md rounded-xl shadow-2xl border-2 border-purple-500/30 p-2 z-20">
      <div className="text-xs font-semibold text-cyan-400 mb-1 px-1">全景導覽</div>
      <canvas
        ref={canvasRef}
        width={180}
        height={180}
        className="bg-slate-800/50 rounded cursor-pointer"
        onClick={(e) => {
          if (!cyInstance) return;
          const canvas = canvasRef.current;
          if (!canvas) return;
          
          const rect = canvas.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const extent = cyInstance.elements().boundingBox();
          const scaleX = canvas.width / extent.w;
          const scaleY = canvas.height / extent.h;
          const scale = Math.min(scaleX, scaleY) * 0.9;
          
          const offsetX = (canvas.width - extent.w * scale) / 2;
          const offsetY = (canvas.height - extent.h * scale) / 2;
          
          const graphX = (x - offsetX) / scale + extent.x1;
          const graphY = (y - offsetY) / scale + extent.y1;
          
          cyInstance.animate({
            center: { eles: cyInstance.collection() },
            pan: { x: canvas.width / 2 - graphX * cyInstance.zoom(), y: canvas.height / 2 - graphY * cyInstance.zoom() },
          }, {
            duration: 300,
          });
        }}
      />
    </div>
  );
}

export default function ConceptMap({ nodes, edges, onNodeClick }: ConceptMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<cytoscape.Core | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !containerRef.current || !nodes.length) return;

    // 轉換節點資料
    const cyNodes = nodes.map((node) => ({
      data: {
        id: node.id,
        label: node.name,
        level: node.level,
        difficulty: node.difficulty,
        category: node.category,
      },
    }));

    // 轉換邊資料
    const cyEdges = edges.map((edge, idx) => ({
      data: {
        id: `e${idx}`,
        source: edge.source,
        target: edge.target,
        type: edge.type,
        strength: edge.strength,
      },
    }));

    // 初始化 Cytoscape
    const cy = cytoscape({
      container: containerRef.current,
      elements: {
        nodes: cyNodes,
        edges: cyEdges,
      },
      style: [
        {
          selector: 'node',
          style: {
            'background-color': (ele: any) => {
              const level = ele.data('level');
              const colors: Record<number, string> = {
                1: '#10b981',
                2: '#3b82f6',
                3: '#f59e0b',
                4: '#ef4444',
              };
              return colors[level] || '#6b7280';
            },
            'label': 'data(label)',
            'color': '#fff',
            'text-outline-color': '#000',
            'text-outline-width': 2,
            'font-size': 12,
            'width': 60,
            'height': 60,
            'text-valign': 'center',
            'text-halign': 'center',
            'text-wrap': 'wrap',
            'text-max-width': '80px',
          },
        },
        {
          selector: 'edge',
          style: {
            'width': (ele: any) => {
              const strength = ele.data('strength');
              return strength === 'strong' ? 3 : strength === 'medium' ? 2 : 1;
            },
            'line-color': (ele: any) => {
              const type = ele.data('type');
              return type === 'prerequisite' ? '#a78bfa' : '#34d399';
            },
            'target-arrow-color': (ele: any) => {
              const type = ele.data('type');
              return type === 'prerequisite' ? '#a78bfa' : '#34d399';
            },
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'line-style': (ele: any) => {
              const type = ele.data('type');
              return type === 'related' ? 'dashed' : 'solid';
            },
            'opacity': 0.6,
          },
        },
        {
          selector: 'node:selected',
          style: {
            'border-width': 4,
            'border-color': '#22d3ee',
          },
        },
        {
          selector: '.highlighted',
          style: {
            'border-width': 5,
            'border-color': '#c084fc',
            'z-index': 999,
          },
        },
      ],
      layout: {
        name: 'cola',
        animate: true,
        randomize: false,
        maxSimulationTime: 3000,
        nodeSpacing: 80,
        edgeLength: 120,
      } as any,
      minZoom: 0.3,
      maxZoom: 2,
    });

    // 點擊事件
    cy.on('tap', 'node', (evt) => {
      const nodeData = evt.target.data();
      const originalNode = nodes.find((n) => n.id === nodeData.id);
      if (originalNode) {
        onNodeClick(originalNode);
      }
    });

    // 監聽導航事件
    const handleNavigateToNode = (event: any) => {
      const { nodeId } = event.detail;
      const targetNode = cy.getElementById(nodeId);
      
      if (targetNode.length > 0) {
        // 移除之前的高亮
        cy.elements().removeClass('highlighted');
        
        // 高亮目標節點
        targetNode.addClass('highlighted');
        
        // 動畫平移到目標節點
        cy.animate({
          center: { eles: targetNode },
          zoom: 1.5,
        }, {
          duration: 500,
        });
        
        // 2秒後移除高亮
        setTimeout(() => {
          targetNode.removeClass('highlighted');
        }, 2000);
      }
    };

    window.addEventListener('navigateToNode', handleNavigateToNode);

    cyRef.current = cy;

    return () => {
      window.removeEventListener('navigateToNode', handleNavigateToNode);
      cy.destroy();
    };
  }, [isClient, nodes, edges, onNodeClick]);

  const handleResetView = () => {
    if (!cyRef.current) return;
    
    cyRef.current.animate({
      fit: {
        eles: cyRef.current.elements(),
        padding: 50,
      },
    }, {
      duration: 500,
    });
  };

  return (
    <div className="w-full h-full relative" style={{ minHeight: '600px' }}>
      <div ref={containerRef} className="w-full h-full" />
      {isClient && <Minimap cyInstance={cyRef.current} />}
      {isClient && (
        <button
          onClick={handleResetView}
          className="absolute top-4 right-64 bg-slate-900/90 backdrop-blur-md hover:bg-slate-800/90 text-cyan-400 font-medium px-4 py-2 rounded-lg shadow-2xl border-2 border-purple-500/30 z-20 flex items-center gap-2 transition-colors"
          title="返回全景視圖"
        >
          <span className="text-lg">🔍</span>
          <span className="text-sm">全景</span>
        </button>
      )}
    </div>
  );
}
