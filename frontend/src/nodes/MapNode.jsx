import { useEffect, useState } from 'react';
import BaseNode from './BaseNode';
import { NodeField } from '../components/ui/NodeField';
import { useStore } from '../store';

export const MapNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [sourceField, setSourceField] = useState(data?.sourceField || 'title');
  const [outputKey, setOutputKey] = useState(data?.outputKey || 'title');

  useEffect(() => {
    updateNodeField(id, 'sourceField', sourceField);
  }, [id, sourceField, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'outputKey', outputKey);
  }, [id, outputKey, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Map"
      handles={[
        { id: 'array', type: 'target', position: 'left' },
        { id: 'output', type: 'source', position: 'right' },
      ]}
    >
      <NodeField
        id={`${id}-source-field`}
        label="Source Field"
        value={sourceField}
        onChange={setSourceField}
        placeholder="title"
      />

      <NodeField
        id={`${id}-output-key`}
        label="Output Key"
        value={outputKey}
        onChange={setOutputKey}
        placeholder="headline"
      />
    </BaseNode>
  );
};
