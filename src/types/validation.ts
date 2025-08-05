import { ValidationResult } from 'flow-platform-node-core'

export type {
  ValidationError,
  ValidationWarning,
  ValidationResult,
  FlowValidationResult,
  CompatibilityValidationResult,
} from 'flow-platform-node-core'

// UI-specific validation states
export interface ValidationState {
  isValidating: boolean
  lastValidated?: string
  result?: ValidationResult
}