import { useEffect, useState } from 'react';
import BaseNode from './BaseNode';
import { NodeField } from '../components/ui/NodeField';
import { useStore } from '../store';

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || 'input.score > 0.5');

  useEffect(() => {
    updateNodeField(id, 'condition', condition);
  }, [condition, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Filter"
      handles={[
        { id: 'input', type: 'target', position: 'left' },
        { id: 'pass', type: 'source', position: 'right', style: { top: '35%' } },
        { id: 'fail', type: 'source', position: 'right', style: { top: '65%' } },
      ]}
    >
      <NodeField
        id={`${id}-condition`}
        label="Condition"
        value={condition}
        onChange={setCondition}
        placeholder="input.score > 0.5"
      />
    </BaseNode>
  );
};
