import { BaseNode } from './BaseNode';

// InputNode uses BaseNode with one output
export const InputNode = ({ id, data }) => {
  return <BaseNode id={id} typeLabel="Input" data={data} outputs={['value']} />;
};
