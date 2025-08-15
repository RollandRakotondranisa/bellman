import React from "react";
import { ReactFlow, MiniMap, Controls, Background } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

const GraphVisualization = ({ nodes, edges }) => {
  return (
    <ReactFlow nodes={nodes} edges={edges} fitView>
      <MiniMap />
      <Controls />
      <Background color="#f0f0f0" gap={16} />
    </ReactFlow>
  );
};

export default GraphVisualization;
