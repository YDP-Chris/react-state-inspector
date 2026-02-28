import { StateVariable, ComponentAnalysis, ParseResult } from '../types';

export class ReactParser {

  static parseComponent(fileContent: string, filename: string): ParseResult {
    try {
      const componentName = this.extractComponentName(fileContent, filename);
      const stateVariables = this.extractStateVariables(fileContent);
      const customHooks = this.extractCustomHooks(fileContent);
      const summary = this.generateSummary(componentName, stateVariables, customHooks);

      return {
        success: true,
        analysis: {
          componentName,
          filename,
          stateVariables,
          customHooks,
          summary
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown parsing error'
      };
    }
  }

  private static extractComponentName(content: string, filename: string): string {
    // Try to extract from export default
    const exportDefaultMatch = content.match(/export\s+default\s+(?:function\s+)?(\w+)/);
    if (exportDefaultMatch) {
      return exportDefaultMatch[1];
    }

    // Try to extract from function declaration
    const functionMatch = content.match(/(?:function|const)\s+(\w+)\s*(?:\(|=)/);
    if (functionMatch) {
      return functionMatch[1];
    }

    // Fallback to filename
    return filename.replace(/\.(jsx?|tsx?)$/, '');
  }

  private static extractStateVariables(content: string): StateVariable[] {
    const stateVars: StateVariable[] = [];

    // Extract useState patterns
    const useStateRegex = /const\s*\[\s*(\w+)\s*,\s*(\w+)\s*\]\s*=\s*useState\s*\(\s*([^)]*)\s*\)/g;
    let match;

    while ((match = useStateRegex.exec(content)) !== null) {
      const [, name, setter, initialValue] = match;
      stateVars.push({
        name,
        setter,
        initialValue: initialValue.trim() || 'undefined',
        type: 'useState',
        dataType: this.inferType(initialValue.trim())
      });
    }

    // Extract useReducer patterns
    const useReducerRegex = /const\s*\[\s*(\w+)\s*,\s*(\w+)\s*\]\s*=\s*useReducer\s*\(\s*(\w+)\s*,\s*([^)]*)\s*\)/g;

    while ((match = useReducerRegex.exec(content)) !== null) {
      const [, name, dispatcher, reducer, initialState] = match;
      stateVars.push({
        name,
        setter: dispatcher,
        initialValue: initialState.trim() || 'undefined',
        type: 'useReducer',
        dataType: this.inferType(initialState.trim())
      });
    }

    return stateVars;
  }

  private static extractCustomHooks(content: string): string[] {
    const customHooks: string[] = [];

    // Look for custom hook usage (functions starting with 'use')
    const customHookRegex = /(?:const|let)\s+(?:\{[^}]+\}|\w+)\s*=\s*(use[A-Z]\w*)\s*\(/g;
    let match;

    while ((match = customHookRegex.exec(content)) !== null) {
      const hookName = match[1];
      if (!['useState', 'useReducer', 'useEffect', 'useContext', 'useMemo', 'useCallback', 'useRef'].includes(hookName)) {
        if (!customHooks.includes(hookName)) {
          customHooks.push(hookName);
        }
      }
    }

    return customHooks;
  }

  private static inferType(initialValue: string): string {
    if (!initialValue || initialValue === 'undefined') return 'undefined';
    if (initialValue === 'null') return 'null';
    if (initialValue === 'true' || initialValue === 'false') return 'boolean';
    if (/^\d+$/.test(initialValue)) return 'number';
    if (/^['"`].*['"`]$/.test(initialValue)) return 'string';
    if (initialValue.startsWith('[')) return 'array';
    if (initialValue.startsWith('{')) return 'object';
    return 'unknown';
  }

  private static generateSummary(componentName: string, stateVars: StateVariable[], customHooks: string[]): string {
    let summary = `## Component: ${componentName}\n\n`;

    if (stateVars.length > 0) {
      summary += `### State Variables:\n`;
      stateVars.forEach(stateVar => {
        summary += `- **${stateVar.name}** (${stateVar.dataType}): ${stateVar.initialValue}\n`;
        if (stateVar.setter) {
          summary += `  - Setter: ${stateVar.setter}()\n`;
        }
        summary += `  - Pattern: ${stateVar.type}\n`;
      });
      summary += '\n';
    }

    if (customHooks.length > 0) {
      summary += `### Custom Hooks:\n`;
      customHooks.forEach(hook => {
        summary += `- ${hook}\n`;
      });
      summary += '\n';
    }

    if (stateVars.length === 0 && customHooks.length === 0) {
      summary += `No state variables or custom hooks detected in this component.\n\n`;
    }

    summary += `### AI Context Summary:\n`;
    summary += `This React component "${componentName}" `;

    if (stateVars.length > 0) {
      summary += `manages ${stateVars.length} state variable${stateVars.length > 1 ? 's' : ''}: `;
      summary += stateVars.map(v => `${v.name} (${v.dataType})`).join(', ');
      summary += '. ';
    }

    if (customHooks.length > 0) {
      summary += `It uses ${customHooks.length} custom hook${customHooks.length > 1 ? 's' : ''}: `;
      summary += customHooks.join(', ') + '. ';
    }

    return summary;
  }
}