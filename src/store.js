import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges, MarkerType } from 'reactflow';

// Zustand store for managing nodes and edges
export const useStore = create((set, get) => ({
  nodeIDs: {}, // tracks count for each node type
  nodes: [],   // array of nodes
  edges: [],   // array of edges

  // Generate a unique node ID based on type
  getNodeID: (type) => {
    const current = get().nodeIDs;
    const count = (current[type] ?? 0) + 1;
    set({ nodeIDs: { ...current, [type]: count } });
    return `${type}-${count}`;
  },

  // Add a new node
  addNode: (node) => set(state => ({ nodes: [...state.nodes, node] })),

  // Handle node changes (position, data updates)
  onNodesChange: (changes) => set(state => ({ nodes: applyNodeChanges(changes, state.nodes) })),

  // Handle edge changes (removal, updates)
  onEdgesChange: (changes) => set(state => ({ edges: applyEdgeChanges(changes, state.edges) })),

  // Handle new connections between nodes
  onConnect: (connection) => set(state => ({
    edges: addEdge(
      { ...connection, type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow } },
      state.edges
    )
  }))
}));
