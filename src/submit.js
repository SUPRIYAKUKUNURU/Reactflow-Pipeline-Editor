import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore(state => state.nodes);
  const edges = useStore(state => state.edges);

  // Check if the graph is a DAG (no cycles)
  const isDAG = (nodes, edges) => {
    const graph = {};
    const visited = {};
    const stack = {};

    // Build adjacency list from edges
    edges.forEach(edge => {
      if (!graph[edge.source]) graph[edge.source] = [];
      graph[edge.source].push(edge.target);
    });

    // DFS to detect cycles
    const hasCycle = (node) => {
      if (!visited[node]) {
        visited[node] = true;
        stack[node] = true;

        if (graph[node]) {
          for (let neighbor of graph[node]) {
            if (!visited[neighbor] && hasCycle(neighbor)) return true;
            else if (stack[neighbor]) return true;
          }
        }
      }
      stack[node] = false;
      return false;
    };

    // Check each node for cycles
    for (let n of nodes.map(n => n.id)) {
      if (hasCycle(n)) return false;
    }
    return true;
  };

  // Handle submit click
  const handleSubmit = () => {
    const result = {
      num_nodes: nodes.length,
      num_edges: edges.length,
      is_dag: isDAG(nodes, edges),
    };
    alert(JSON.stringify(result, null, 2)); // Show DAG info
  };

  return (
    <div style={{padding:15, display:'flex', justifyContent:'center', backgroundColor:'#1C2536'}}>
      <div style={{ position: "absolute", bottom: 10, right: 10, fontSize: 12, color: "#888" }}>
        <a
          href="https://reactflow.dev"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none", color: "#4F90FF" }}
        >
          React Flow
        </a>
      </div>
      <button
        onClick={handleSubmit}
        style={{
          padding:'10px 25px',
          fontSize:16,
          color:'#fff',
          backgroundColor:'#4F90FF',
          border:'none',
          borderRadius:8,
          cursor:'pointer'
        }}
      >
        Submit
      </button>
    </div>
  );
};
