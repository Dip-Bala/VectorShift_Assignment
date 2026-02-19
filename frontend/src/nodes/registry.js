// frontend/src/nodes/registry.js
import { InputNode } from './InputNode';
import { OutputNode } from './OutputNode';
import { LLMNode } from './LLMNode';
import { TextNode } from './TextNode';
import { DelayNode } from './DelayNode';
import { FilterNode } from './FilterNode';
import { MapNode } from './MapNode';
import { LoggerNode } from './LoggerNode';
import { MergeNode } from './MergeNode';

export const NODE_REGISTRY = [
  { type: 'customInput', label: 'Input', component: InputNode, color: '#6ede87' },
  { type: 'llm', label: 'LLM', component: LLMNode, color: '#f59e0b' },
  { type: 'customOutput', label: 'Output', component: OutputNode, color: '#6865A5' },
  { type: 'text', label: 'Text', component: TextNode, color: '#3b82f6' },
  { type: 'merge', label: 'Merge', component: MergeNode, color: '#14b8a6' },
  { type: 'delay', label: 'Delay', component: DelayNode, color: '#eab308' },
  { type: 'filter', label: 'Filter', component: FilterNode, color: '#f97316' },
  { type: 'map', label: 'Map', component: MapNode, color: '#06b6d4' },
  { type: 'logger', label: 'Logger', component: LoggerNode, color: '#ef4444' },
];

export const NODE_TYPES = Object.fromEntries(
  NODE_REGISTRY.map((n) => [n.type, n.component])
);

export const NODE_COLORS = Object.fromEntries(
  NODE_REGISTRY.map((n) => [n.type, n.color])
);
