// src/utils/bellmanFord.js
export function bellmanFord(graph, source) {
  const { nodes, edges } = graph;
  const distance = {};
  const predecessor = {};

  // Initialisation
  for (const node of nodes) {
    distance[node.id] = Infinity;
    predecessor[node.id] = null;
  }
  distance[source] = 0;

  // Relaxation |V| - 1 fois
  for (let i = 0; i < nodes.length - 1; i++) {
    for (const edge of edges) {
      const u = edge.source;
      const v = edge.target;
      const w = edge.data?.weight || 0;

      if (distance[u] + w < distance[v]) {
        distance[v] = distance[u] + w;
        predecessor[v] = u;
      }
    }
  }

  // Détection de cycle négatif
  for (const edge of edges) {
    const u = edge.source;
    const v = edge.target;
    const w = edge.data?.weight || 0;

    if (distance[u] + w < distance[v]) {
      throw new Error("⚠️ Cycle de poids négatif détecté !");
    }
  }

  return { distance, predecessor };
}