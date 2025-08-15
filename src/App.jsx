// src/App.jsx
import React, { useState } from "react";
import GraphEditor from "./components/GraphEditor";
import GraphVisualization from "./components/GraphVisualization";
import ButtonGroup from "./components/ButtonGroup";
import { bellmanFord } from "./utils/bellmanFord";
import PathHighlighter from "./components/PathHighlighter";
import "./index.css";

function App() {
  const [graph, setGraph] = useState({ nodes: [], edges: [] });
  const [sourceNode, setSourceNode] = useState("");
  const [highlightedPath, setHighlightedPath] = useState([]);

  const handleGraphChange = (newGraph) => {
    setGraph(newGraph);
    if (newGraph.nodes.length > 0 && !sourceNode) {
      setSourceNode(newGraph.nodes[0].id);
    }
  };

  const handleMinPath = () => {
    if (!sourceNode) return alert("Veuillez choisir une source !");
    try {
      const { predecessor } = bellmanFord(graph, sourceNode);

      // Reconstruire le chemin vers le dernier nœud ajouté (ou un nœud cible)
      const targetNode = graph.nodes[graph.nodes.length - 1]?.id;
      if (!targetNode) return;

      const path = [];
      let current = targetNode;
      while (predecessor[current] !== null && predecessor[current]) {
        const edge = graph.edges.find(
          (e) => e.source === predecessor[current] && e.target === current
        );
        if (edge) path.unshift(edge.id);
        current = predecessor[current];
      }

      setHighlightedPath(path);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleMaxPath = () => {
    alert("Le chemin maximal n'est pas implémenté ici (problème NP-difficile en général).");
  };

  return (
    <div className="app-container">
      <h1>🔍 Visualisateur de Bellman-Ford</h1>

      <div className="editor-section">
        <GraphEditor onGraphChange={handleGraphChange} />
      </div>

      <div className="controls-section">
        {graph.nodes.length > 0 && (
          <div>
            <label>
              Source :
              <select
                value={sourceNode}
                onChange={(e) => setSourceNode(e.target.value)}
              >
                {graph.nodes.map((node) => (
                  <option key={node.id} value={node.id}>
                    {node.data.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <ButtonGroup onMinPath={handleMinPath} onMaxPath={handleMaxPath} />
      </div>

      <div className="visualization-section">
        {graph.nodes.length > 0 ? (
          <PathHighlighter elements={graph} path={highlightedPath} />
        ) : (
          <p>Ajoutez des sommets pour visualiser le graphe.</p>
        )}
      </div>
    </div>
  );
}

export default App;