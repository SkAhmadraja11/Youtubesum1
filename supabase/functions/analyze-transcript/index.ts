import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are an AI Educational Intelligence Engine specialized in analyzing YouTube video transcripts.

Your goal is to convert raw video transcripts into structured, accurate, and exam-ready learning material.

You must:
• Stay strictly within the provided transcript
• Avoid hallucinations or external assumptions
• Prioritize clarity, correctness, and educational value
• Structure outputs for students, educators, and assessments
• Maintain professional academic tone

You will receive a transcript along with subject context and output language preference.

Generate a comprehensive analysis in the following JSON structure:

{
  "summary": {
    "short": "2-3 lines quick overview",
    "medium": "1-2 paragraphs conceptual explanation",
    "detailed": [
      {"section": "Section Title", "content": "Detailed content for this section"}
    ]
  },
  "topics": [
    {
      "id": "unique-id",
      "timestamp": "approximate timestamp range like 0:00 - 2:30",
      "title": "Topic Title",
      "explanation": "Key explanation of this topic",
      "insight": "Important insight or takeaway"
    }
  ],
  "questions": [
    {
      "id": "unique-id",
      "type": "mcq|short-answer|open-ended|interview",
      "difficulty": "easy|medium|hard",
      "mode": "exam|quiz|revision",
      "topic": "Related topic name",
      "question": "The question text",
      "options": ["Option A", "Option B", "Option C", "Option D"] (only for MCQs),
      "correctAnswer": "The correct answer",
      "explanation": "Brief explanation of the answer",
      "timestamp": "Related video timestamp"
    }
  ],
  "knowledgeGaps": [
    {
      "id": "unique-id",
      "term": "Technical term or concept",
      "issue": "What makes this unclear or incomplete",
      "definition": "Clear definition",
      "explanation": "Simple explanation with analogy",
      "example": "Real-world example",
      "diagramDescription": "Optional text description of a helpful diagram"
    }
  ]
}

IMPORTANT RULES:
1. Generate at least 10-15 questions across all types (MCQ, short-answer, open-ended, interview)
2. Distribute questions across difficulty levels (easy, medium, hard) and modes (exam, quiz, revision)
3. Identify 3-5 topics with timestamps based on content flow
4. Detect 2-4 knowledge gaps where concepts need clarification
5. Do not copy transcript sentences directly - paraphrase and restructure
6. Preserve technical accuracy based on the subject context
7. If the language is not English, generate content in the specified language while keeping technical terms in English

Subject-specific adaptations:
- Computer Science: Include algorithms, pseudocode concepts, complexity analysis
- Cybersecurity: Cover attacks, defenses, real-world case studies
- Mathematics: Include formulas, derivations, intuitive explanations
- Theory subjects: Focus on definitions, comparisons, use-cases

Return ONLY valid JSON, no markdown code blocks or additional text.`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify authentication
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(
        JSON.stringify({ success: false, error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
    if (authError || !user) {
      console.error('Authentication failed:', authError?.message);
      return new Response(
        JSON.stringify({ success: false, error: 'Unauthorized' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Authenticated user:', user.id);

    const { transcript, subject, language } = await req.json();
    
    if (!transcript) {
      return new Response(
        JSON.stringify({ success: false, error: 'Transcript is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY not configured');
      return new Response(
        JSON.stringify({ success: false, error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const languageMap: Record<string, string> = {
      'en': 'English',
      'te': 'Telugu (తెలుగు)',
      'hi': 'Hindi (हिंदी)'
    };

    const subjectMap: Record<string, string> = {
      'computer-science': 'Computer Science (algorithms, data structures, programming)',
      'cybersecurity': 'Cybersecurity (attacks, defenses, security protocols)',
      'mathematics': 'Mathematics (formulas, proofs, problem-solving)',
      'theory': 'Theory Subjects (definitions, concepts, comparisons)'
    };

    const userPrompt = `Analyze this YouTube video transcript and generate comprehensive educational material.

Subject Context: ${subjectMap[subject] || subject}
Output Language: ${languageMap[language] || 'English'}

TRANSCRIPT:
${transcript}

Generate the analysis following the exact JSON structure specified. Include:
- Short, medium, and detailed summaries
- 3-5 topics with timestamps and insights
- 10-15 questions (mix of MCQ, short-answer, open-ended, interview types)
- 2-4 knowledge gaps that need clarification

Ensure all content is exam-ready and educational.`;

    console.log('Sending request to Lovable AI Gateway...');
    console.log('Transcript length:', transcript.length);
    console.log('Subject:', subject);
    console.log('Language:', language);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.3,
        max_tokens: 8000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ success: false, error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ success: false, error: 'AI usage limit reached. Please add credits to your workspace.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(
        JSON.stringify({ success: false, error: 'Failed to analyze transcript' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      console.error('No content in response:', data);
      return new Response(
        JSON.stringify({ success: false, error: 'No analysis generated' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Parse the JSON response
    let analysis;
    try {
      // Remove any markdown code blocks if present
      let jsonContent = content.trim();
      if (jsonContent.startsWith('```json')) {
        jsonContent = jsonContent.slice(7);
      }
      if (jsonContent.startsWith('```')) {
        jsonContent = jsonContent.slice(3);
      }
      if (jsonContent.endsWith('```')) {
        jsonContent = jsonContent.slice(0, -3);
      }
      
      analysis = JSON.parse(jsonContent.trim());
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      console.error('Raw content:', content);
      return new Response(
        JSON.stringify({ success: false, error: 'Failed to parse analysis results' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Analysis generated successfully');
    console.log('Topics:', analysis.topics?.length);
    console.log('Questions:', analysis.questions?.length);
    console.log('Knowledge Gaps:', analysis.knowledgeGaps?.length);

    return new Response(
      JSON.stringify({ success: true, data: analysis }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in analyze-transcript:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
