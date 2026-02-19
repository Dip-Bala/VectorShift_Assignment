import { useEffect, useMemo, useRef, useState } from 'react';
import BaseNode from './BaseNode';
import { useStore } from '../store';
import { useUpdateNodeInternals } from 'reactflow';
import { NodeField } from '../components/ui/NodeField';

const validJSVariableRegex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
export const TextNode = ({ id, data }) => {
  const updateNodeInternals = useUpdateNodeInternals();
  const setEdges = useStore((state) => state.setEdges);
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [text, setText] = useState(data?.text || '');
  const textareaRef = useRef(null);

  const MIN_WIDTH = 200;
  const MAX_WIDTH = 400;

  const nodeWidth = useMemo(() => {
    const lines = text.split('\n');
    const longestLine = Math.max(...lines.map(line => line.length));

    const estimatedWidth = longestLine * 8;

    return Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, estimatedWidth));
  }, [text]);

  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = 'auto'
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`

  }, [text])

  const variables = useMemo(() => {
    const matches = text.matchAll(validJSVariableRegex);
    const matchesArr = Array.from(matches);
    const uniqueVariables = new Set();
    matchesArr.forEach(match => {
      uniqueVariables.add(match[1])
    })
    return Array.from(uniqueVariables);
  }, [text])

  const handles = useMemo(() => {
    let h = []
    variables.forEach(variable => {
      h.push({
        id: `var-${variable}`,
        type: 'target',
        position: 'left'
      })
    })
    return [
      ...h,
      { id: 'output', type: 'source', position: 'right' }
    ]
  }, [variables])


  useEffect(() => {
    const validHandleIds = new Set(
      handles.map(h => `${id}-${h.id}`)
    );

    setEdges( prevEdges => 
      prevEdges.filter(edge => {
        if (edge.target === id) {
          return validHandleIds.has(edge.targetHandle);
        }

        if (edge.source === id) {
          return validHandleIds.has(edge.sourceHandle);
        }

        return true;
      })
    );

  }, [handles, id, setEdges]);


  useEffect(() => {
    updateNodeInternals(id);
  }, [id, text, updateNodeInternals]);

  useEffect(() => {
    updateNodeField(id, 'text', text);
  }, [id, text, updateNodeField]);


  return (
    <BaseNode
      id={id}
      title="Text"
      handles={handles}
      style={{ width: nodeWidth }}
    >
      <NodeField
        textareaRef={textareaRef}
        id={`${id}-text`}
        label="Text"
        type="textarea"
        value={text}
        onChange={setText}
        placeholder="Use variables like {{input}}"
      />
    </BaseNode>
  );
};
