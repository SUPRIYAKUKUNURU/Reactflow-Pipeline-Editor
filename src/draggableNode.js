export const DraggableNode = ({ type, label }) => {
  // Set drag data for ReactFlow
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div 
      draggable 
      onDragStart={(e) => onDragStart(e, type)}
      style={{
        cursor:'grab',
        minWidth:'80px',
        height:'60px',
        display:'flex',
        alignItems:'center',
        justifyContent:'center',
        borderRadius:8,
        backgroundColor:'#4F90FF',
        color:'#fff',
        fontWeight:'bold'
      }}
    >
      {label} {/* Node label */}
    </div>
  );
};
