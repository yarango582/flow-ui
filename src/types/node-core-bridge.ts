import {
  NodeMetadata,
  CompatibilityLevel
} from 'flow-platform-node-core'


export interface FlowNodeDefinition extends NodeMetadata {
  position: Position
  selected?: boolean
  dragging?: boolean
  configuration: Record<string, any>
}

export interface FlowMetadata {
  createdAt: string
  updatedAt: string
  createdBy?: string
  version: number
  tags?: string[]
  lastExecutedAt?: string
  executionCount?: number
  [key: string]: any
}

export interface NormalizedFlow {
  id: string
  name: string
  description?: string
  nodes: FlowNodeDefinition[]
  connections: FlowConnection[]
  metadata: FlowMetadata
}

export interface FlowConnection {
  id: string
  sourceNodeId: string
  sourceHandle: string
  targetNodeId: string
  targetHandle: string

  // Validación de compatibilidad (de node-core)
  compatibility?: CompatibilityLevel
}

export interface Position {
  x: number
  y: number
}
