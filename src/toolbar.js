import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div style={{padding:10, display:'flex', gap:10, backgroundColor:'#1C2536'}}>
      <DraggableNode type="customInput" label="Input"/>
     <DraggableNode type="text" label="Text"/>
      <DraggableNode type="llm" label="LLM"/>
       <DraggableNode type="math" label="Math"/>
      <DraggableNode type="customOutput" label="Output"/>

     
    </div>
  );
};
