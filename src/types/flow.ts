import {
  NodeMetadata,
  CompatibilityValidationResult,
  FlowValidationResult,
} from 'flow-platform-node-core'
import { Position } from './node-core-bridge'

export type FlowStatus = 'draft' | 'active' | 'inactive' | 'archived'

// Usar metadata de node-core directamente
export interface NodeInstance
  extends Omit<NodeMetadata, 'compatibilityMatrix'> {
  id: string
  position: Position
  configuration: Record<string, any> // Config específica del nodo

  // ReactFlow específico
  selected?: boolean
  dragging?: boolean
}

// Conexiones que usen la validación de node-core
export interface NodeConnection {
  fromNodeId: string
  fromOutput: string
  toNodeId: string
  toInput: string

  // ✅ Validación usando node-core
  validationResult?: CompatibilityValidationResult
}

// Re-export flow validation from node-core for consistency
export type { FlowValidationResult }

export interface CreateFlowRequest {
  name: string
  description?: string
  status: FlowStatus
  nodes: NodeInstance[]
  connections: NodeConnection[]
  metadata?: Record<string, any>
}

export interface UpdateFlowRequest {
  name?: string
  description?: string
  status?: FlowStatus
  nodes?: NodeInstance[]
  connections?: NodeConnection[]
  metadata?: Record<string, any>
}

export interface FlowVersion {
  version: number
  createdAt: string
  createdBy?: string
  changes?: string
  nodeCount: number
}

export interface FlowSummary {
  id: string
  name: string
  description?: string
  version: number
  status: FlowStatus
  nodeCount: number
  createdAt: string
  updatedAt: string
}

export interface Flow {
  id: string
  name: string
  description?: string
  nodes: NodeInstance[]
  connections: NodeConnection[]
  version: number
  status: FlowStatus
  metadata?: Record<string, any>
  createdAt: string
  updatedAt: string
  createdBy?: string
}
