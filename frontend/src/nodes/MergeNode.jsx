import { useEffect, useState } from 'react';
import BaseNode from './BaseNode';
import { NodeField } from '../components/ui/NodeField';
import { useStore } from '../store';

export const MergeNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');
  const [delimiter, setDelimiter] = useState(data?.delimiter || `" "`);

  useEffect(() => {
    updateNodeField(id, 'strategy', strategy);
  }, [id, strategy, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'delimiter', delimiter);
  }, [delimiter, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Merge"
      handles={[
        { id: 'a', type: 'target', position: 'left', style: { top: '35%' } },
        { id: 'b', type: 'target', position: 'left', style: { top: '65%' } },
        { id: 'merged', type: 'source', position: 'right' },
      ]}
    >
      <NodeField
        id={`${id}-strategy`}
        label="Strategy"
        type="select"
        value={strategy}
        onChange={setStrategy}
        options={[
          { label: 'Concat', value: 'concat' },
          { label: 'JSON Merge', value: 'jsonMerge' },
          { label: 'Array', value: 'array' },
        ]}
      />
      <NodeField id={`${id}-delimiter`} label="Delimiter" value={delimiter} onChange={setDelimiter} />
    </BaseNode>
  );
};
