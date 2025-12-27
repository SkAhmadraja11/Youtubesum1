import { supabase } from '@/integrations/supabase/client';
import type { AnalysisResult, Subject, Language } from '@/types/education';

interface AnalyzeResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
}

export async function analyzeTranscript(
  transcript: string,
  subject: Subject,
  language: Language
): Promise<AnalyzeResponse> {
  try {
    // Get the current session for authentication
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return {
        success: false,
        error: 'Please sign in to analyze transcripts',
      };
    }

    const { data, error } = await supabase.functions.invoke('analyze-transcript', {
      body: { transcript, subject, language },
    });

    if (error) {
      console.error('Edge function error:', error);
      
      if (error.message?.includes('Unauthorized') || error.message?.includes('401')) {
        return {
          success: false,
          error: 'Please sign in to analyze transcripts',
        };
      }
      
      return { success: false, error: error.message };
    }

    if (!data.success) {
      return { success: false, error: data.error || 'Analysis failed' };
    }

    return { success: true, data: data.data };
  } catch (err) {
    console.error('Error calling analyze-transcript:', err);
    return { 
      success: false, 
      error: err instanceof Error ? err.message : 'Failed to analyze transcript' 
    };
  }
}
