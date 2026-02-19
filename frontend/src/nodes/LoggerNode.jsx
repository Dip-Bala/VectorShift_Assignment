import { useEffect, useState } from 'react';
import BaseNode from './BaseNode';
import { NodeField } from '../components/ui/NodeField';
import { useStore } from '../store';

export const LoggerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [logLevel, setLogLevel] = useState(data?.logLevel || 'info');
  const [label, setLabel] = useState(data?.label || 'Pipeline Log');

  useEffect(() => {
    updateNodeField(id, 'logLevel', logLevel);
  }, [id, logLevel, updateNodeField]);

  useEffect(() => {
    updateNodeField(id, 'label', label);
  }, [id, label, updateNodeField]);

  return (
    <BaseNode
      id={id}
      title="Logger"
      handles={[
        { id: 'input', type: 'target', position: 'left' },
        { id: 'output', type: 'source', position: 'right' },
      ]}
    >
      <NodeField
        id={`${id}-log-level`}
        label="Log Level"
        type="select"
        value={logLevel}
        onChange={setLogLevel}
        options={[
          { label: 'Info', value: 'info' },
          { label: 'Warn', value: 'warn' },
          { label: 'Error', value: 'error' },
        ]}
      />
      <NodeField id={`${id}-label`} label="Label" value={label} onChange={setLabel} />
    </BaseNode>
  );
};
