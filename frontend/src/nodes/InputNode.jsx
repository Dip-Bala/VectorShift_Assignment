import { useEffect, useState } from 'react';
import  BaseNode  from './BaseNode';
import { NodeField } from '../components/ui/NodeField';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  useEffect(() => {
    updateNodeField(id, 'inputName', currName);
  }, [currName, id, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'inputType', inputType);
  }, [id, inputType, updateNodeField]);

  return (
    <BaseNode id={id} title="Input" handles={[{ id: 'value', type: 'source', position: 'right' }]}>
      <NodeField id={`${id}-name`} label="Name" value={currName} onChange={setCurrName} />
      <NodeField
        id={`${id}-type`}
        label="Type"
        type="select"
        value={inputType}
        onChange={setInputType}
        options={[
          { label: 'Text', value: 'Text' },
          { label: 'File', value: 'File' },
        ]}
      />
    </BaseNode>
  );
};
