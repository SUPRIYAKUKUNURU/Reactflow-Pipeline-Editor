import { BaseNode } from './BaseNode';

// TextNode uses BaseNode with 1 input and 1 output
export const TextNode = ({ id, data }) => {
  return <BaseNode id={id} typeLabel="Text" data={data} inputs={['input']} outputs={['output']} />;
};
