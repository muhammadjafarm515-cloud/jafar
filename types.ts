
export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export enum PMBOKCategory {
  DEFINITION = 'Definition',
  INPUTS = 'Inputs',
  TOOLS = 'Tools & Techniques',
  OUTPUTS = 'Outputs',
  PROBLEMS = 'Problems',
  EXAMPLES = 'Examples'
}
