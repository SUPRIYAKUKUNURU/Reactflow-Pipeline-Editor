// Topological sort of a directed graph
// Returns sorted nodes or null if a cycle exists
export function topologicalSort(adj, nodes) {
  const visited = {}; // permanently visited nodes
  const temp = {};    // nodes in current DFS path
  const stack = [];
  let hasCycle = false;

  function dfs(node) {
    if (temp[node]) hasCycle = true; // cycle detected
    if (!visited[node] && !hasCycle) {
      temp[node] = true;
      adj[node].forEach(dfs);
      temp[node] = false;
      visited[node] = true;
      stack.push(node);
    }
  }

  nodes.forEach(dfs);
  return hasCycle ? null : stack.reverse();
}
