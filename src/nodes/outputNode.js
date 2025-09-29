import { BaseNode } from './BaseNode';

// OutputNode uses BaseNode with 1 input
export const OutputNode = ({ id, data }) => {
  return <BaseNode id={id} typeLabel="Output" data={data} inputs={['value']} />;
};
