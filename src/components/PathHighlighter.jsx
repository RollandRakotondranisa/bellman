// src/components/PathHighlighter.jsx
import React from "react";
import { ReactFlow, MiniMap, Controls, Background } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const PathHighlighter = ({ elements, path }) => {
  const { nodes, edges } = elements;

  const highlightedEdges = edges.map((edge) => ({
    ...edge,
    animated: path.includes(edge.id),
    style: path.includes(edge.id)
      ? { stroke: "red", strokeWidth: 4 }
      : { stroke: "#555", strokeWidth: 1.5 },
  }));

  return (
    <div style={{ height: "60vh", width: "100%", border: "1px solid #ccc", borderRadius: "8px" }}>
      <ReactFlow nodes={nodes} edges={highlightedEdges} fitView>
        <MiniMap />
        <Controls />
        <Background color="#f4f4f4" gap={16} />
      </ReactFlow>
    </div>
  );
};

export default PathHighlighter;