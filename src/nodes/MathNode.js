import { BaseNode } from './BaseNode';

// MathNode uses BaseNode with 2 inputs and 1 output
export const MathNode = ({ id, data }) => {
  return <BaseNode id={id} typeLabel="Math" data={data} inputs={['a','b']} outputs={['result']} />;
};
