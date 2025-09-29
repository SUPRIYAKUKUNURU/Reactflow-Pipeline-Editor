import { Handle, Position } from 'reactflow'; // Handles are connection points for edges in ReactFlow
// import { useState } from 'react';

// BaseNode is a reusable component for all custom nodes (Input, Output, Math, etc.)
export const BaseNode = ({ id, typeLabel, data, inputs = [], outputs = [] }) => {
  // Local state to manage node-specific fields/data
  // const [fields, setFields] = useState(data || {});

  return (
    <div 
      style={{ 
        width: 180,
        minHeight: 80, 
        border: '1px solid #4F90FF', 
        padding: 8, 
        borderRadius: 6, 
        backgroundColor: '#2A2F44', 
        color: '#fff', 
        fontWeight: 'bold', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center' 
      }}
    >
      {/* Node type label displayed at top */}
      <div>{typeLabel}</div>

      {/* Render input handles on the left side */}
      {inputs.map((input, i) => (
        <Handle 
          key={i} 
          type="target" // target handle: receives connections
          position={Position.Left} // place handle on left side
          id={`${id}-${input}`} // unique handle ID for connections
        />
      ))}

      {/* Render output handles on the right side */}
      {outputs.map((output, i) => (
        <Handle 
          key={i} 
          type="source" // source handle: sends connections
          position={Position.Right} // place handle on right side
          id={`${id}-${output}`} // unique handle ID for connections
        />
      ))}
    </div>
  );
};
