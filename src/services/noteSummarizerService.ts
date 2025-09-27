export interface SummaryRequest {
  notes: string;
  summaryType: 'brief' | 'detailed' | 'key-points';
  subject?: string;
}

export interface SummaryResult {
  id: string;
  originalLength: number;
  wordCount: number;
  summaryType: string;
  subject: string;
  summary: string;
  keyPoints: string[];
  confidence: number;
  generatedAt: string;
  studySuggestions: string[];
  relatedTopics: string[];
}

export const summarizeNotes = async (request: SummaryRequest): Promise<SummaryResult> => {
  const response = await fetch('/api/ai/summarize-notes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Failed to summarize notes: ${response.statusText}`);
  }

  const data = await response.json();
  return data.result;
};
