export interface StateVariable {
  name: string;
  setter?: string;
  initialValue: string;
  type: 'useState' | 'useReducer' | 'customHook';
  dataType?: string;
}

export interface ComponentAnalysis {
  componentName: string;
  filename: string;
  stateVariables: StateVariable[];
  customHooks: string[];
  summary: string;
}

export interface ParseResult {
  success: boolean;
  analysis?: ComponentAnalysis;
  error?: string;
}