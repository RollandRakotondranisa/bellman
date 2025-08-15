// src/components/ButtonGroup.jsx
import React from "react";

const ButtonGroup = ({ onMinPath, onMaxPath }) => {
  return (
    <div className="button-group" style={{ margin: "20px 0" }}>
      <button onClick={onMinPath}>📉 Chemin Minimal (Bellman-Ford)</button>
      <button onClick={onMaxPath}>📈 Chemin Maximal</button>
    </div>
  );
};

export default ButtonGroup;