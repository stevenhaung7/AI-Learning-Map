export interface AIConceptNode {
  id: string;
  name: string;
  description: string;
  category: string;
  level: 1 | 2 | 3 | 4;
  prerequisites: string[];
  related: string[];
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  crossDiscipline: string;
  estimatedTime?: string;
  resources?: {
    articles?: string[];
    videos?: string[];
    papers?: string[];
    code?: string[];
  };
  examples?: any[];
}

export interface GraphEdge {
  source: string;
  target: string;
  type: 'prerequisite' | 'related';
  strength: 'strong' | 'medium' | 'weak';
}

export interface GraphData {
  name: string;
  description: string;
  version: string;
  lastUpdated: string;
  totalLevels: number;
  totalNodes: number;
  nodes: AIConceptNode[];
  edges: GraphEdge[];
  statistics?: any;
  metadata?: any;
}

export interface CytoscapeNode {
  data: {
    id: string;
    label: string;
    level: number;
    difficulty: string;
    category: string;
  };
}

export interface CytoscapeEdge {
  data: {
    id: string;
    source: string;
    target: string;
    type: string;
    strength: string;
  };
}
