// Re-export interfaces from their specific modules to avoid duplication
export type { NodeInstance, NodeConnection, FlowStatus } from './flow'
export type { 
  ValidationError, 
  ValidationWarning, 
  ValidationResult,
  ValidationState 
} from './validation'

// Import for internal use
import type { NodeInstance, NodeConnection, FlowStatus } from './flow'

// Generic Flow interface using the standardized types
export interface Flow {
  id: string
  name: string
  description?: string
  nodes: NodeInstance[]
  connections: NodeConnection[]
  version: number
  status: FlowStatus
  createdAt: string
  updatedAt: string
}

export interface Schedule {
  id: string
  flowId: string
  name: string
  description?: string
  cronExpression: string
  timezone: string
  enabled: boolean
  lastRun?: string
  nextRun?: string
  createdAt: string
  updatedAt: string
}

export interface Execution {
  id: string
  flowId: string
  scheduleId?: string
  status: 'pending' | 'running' | 'success' | 'failed' | 'cancelled' | 'timeout'
  startTime: string
  endTime?: string
  duration?: number
  recordsProcessed: number
  errorMessage?: string
}

export interface NodeDefinition {
  type: string
  name: string
  description: string
  version: string
  category: string
  inputs: NodeInput[]
  outputs: NodeOutput[]
}

export interface NodeInput {
  name: string
  type: string
  required: boolean
  description?: string
}

export interface NodeOutput {
  name: string
  type: string
  description?: string
}