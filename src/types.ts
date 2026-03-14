export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AgentSettings {
  name: string;
  persona: string;
  businessInfo: string;
  rules: string[];
  systemPrompt: string;
  transferKeyword: string;
}

export type View = 'dashboard' | 'connection' | 'config' | 'simulator' | 'human-chat';
