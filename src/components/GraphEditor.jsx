// src/components/GraphEditor.jsx
import React, { useState } from "react";

const GraphEditor = ({ onGraphChange }) => {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const addNode = () => {
    const id = `x${nodes.length + 1}`;
    const newNode = {
      id,
      data: { label: id },
      position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
    };
    const updatedNodes = [...nodes, newNode];
    setNodes(updatedNodes);
    onGraphChange({ nodes: updatedNodes, edges });
  };

  const removeNode = (id) => {
    const updatedNodes = nodes.filter((n) => n.id !== id);
    const updatedEdges = edges.filter((e) => e.source !== id && e.target !== id);
    setNodes(updatedNodes);
    setEdges(updatedEdges);
    onGraphChange({ nodes: updatedNodes, edges: updatedEdges });
  };

  const addEdge = () => {
    const source = document.getElementById("source-select").value;
    const target = document.getElementById("target-select").value;
    const weight = parseInt(document.getElementById("weight-input").value) || 0;

    if (!source || !target || source === target) return alert("Sélectionnez source et cible valides.");

    const edgeId = `${source}-${target}`;
    if (edges.some((e) => e.id === edgeId)) return alert("Arc déjà existant.");

    const newEdge = {
      id: edgeId,
      source,
      target,
      label: weight.toString(),
      data: { weight },
      animated: false,
    };

    const updatedEdges = [...edges, newEdge];
    setEdges(updatedEdges);
    onGraphChange({ nodes, edges: updatedEdges });
  };

  return (
    <div className="graph-editor">
      <h2>✏️ Éditeur de Graphe</h2>

      <button onClick={addNode}>➕ Ajouter un sommet</button>

      <ul>
        {nodes.map((node) => (
          <li key={node.id}>
            {node.data.label}
            <button onClick={() => removeNode(node.id)} style={{ marginLeft: "8px" }}>
              🗑️
            </button>
          </li>
        ))}
      </ul>

      {nodes.length >= 2 && (
        <div className="add-edge-form">
          <h3>🔗 Ajouter un arc</h3>
          <select id="source-select">
            <option value="">Source</option>
            {nodes.map((node) => (
              <option key={node.id} value={node.id}>
                {node.data.label}
              </option>
            ))}
          </select>
          →
          <select id="target-select">
            <option value="">Cible</option>
            {nodes.map((node) => (
              <option key={node.id} value={node.id}>
                {node.data.label}
              </option>
            ))}
          </select>
          <input id="weight-input" type="number" placeholder="Poids" defaultValue="1" />
          <button onClick={addEdge}>Ajouter</button>
        </div>
      )}
    </div>
  );
};

export default GraphEditor;