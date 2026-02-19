import { useEffect, useState } from 'react';
import BaseNode from './BaseNode';
import { NodeField } from '../components/ui/NodeField';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  useEffect(() => {
    updateNodeField(id, 'outputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'outputType', outputType);
  }, [id, outputType, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Output"
      handles={[{ id: 'value', type: 'target', position: 'left' }]}
    >
      <NodeField id={`${id}-name`} label="Name" value={currName} onChange={setCurrName} />
      <NodeField
        id={`${id}-type`}
        label="Type"
        type="select"
        value={outputType}
        onChange={setOutputType}
        options={[
          { label: 'Text', value: 'Text' },
          { label: 'Image', value: 'Image' },
        ]}
      />
    </BaseNode>
  );
};
