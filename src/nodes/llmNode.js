import { BaseNode } from './BaseNode';


// LLMNode uses BaseNode with 2 inputs and 1 output
export const LLMNode = ({ id, data }) => {
  return <BaseNode id={id} typeLabel="LLM" data={data} inputs={['system','prompt']} outputs={['response']} />;
};
