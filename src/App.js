import { ReactFlowProvider } from 'reactflow';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <ReactFlowProvider> {/* Provides ReactFlow context to all child components */}
      <div style={{display:'flex', flexDirection:'column', height:'100vh'}}>
        <PipelineToolbar/> {/* Toolbar for pipeline actions */}
        <PipelineUI/> {/* Main ReactFlow canvas */}
        <SubmitButton/> {/* Button to submit pipeline */}
      </div>
    </ReactFlowProvider>
  );
}

export default App;
