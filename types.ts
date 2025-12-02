export enum SummaryLength {
  ONE_SENTENCE = '单句摘要',
  THREE_SENTENCES = '三句摘要',
  FIVE_SENTENCES = '五句摘要'
}

export enum Tone {
  PROFESSIONAL = '专业',
  CASUAL = '通俗',
  ACADEMIC = '学术'
}

export interface SummaryResult {
  title: string;
  summary: string;
  keyPoints: string[];
  tags: string[];
  sentiment: string;
}

export interface AppState {
  inputText: string;
  isLoading: boolean;
  result: SummaryResult | null;
  error: string | null;
  config: {
    length: SummaryLength;
    tone: Tone;
  };
}