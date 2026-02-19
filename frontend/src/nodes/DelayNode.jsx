import { useEffect, useState } from 'react';
import BaseNode from './BaseNode';
import { NodeField } from '../components/ui/NodeField'
import { useStore } from '../store';

export const DelayNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [durationMs, setDurationMs] = useState(data?.durationMs || '1000');

  useEffect(() => {
    updateNodeField(id, 'durationMs', durationMs);
  }, [durationMs, id, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Delay"
      handles={[
        { id: 'input', type: 'target', position: 'left' },
        { id: 'output', type: 'source', position: 'right' },
      ]}
    >
      <NodeField
        id={`${id}-duration`}
        label="Duration (ms)"
        value={durationMs}
        onChange={setDurationMs}
        placeholder="1000"
      />
    </BaseNode>
  );
};
