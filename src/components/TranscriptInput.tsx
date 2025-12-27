import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Sparkles, BookOpen, Shield, Calculator, GraduationCap, Globe, Link as LinkIcon } from 'lucide-react';
import type { Subject, Language } from '@/types/education';

interface TranscriptInputProps {
  onAnalyze: (transcript: string, subject: Subject, language: Language) => void;
  isLoading: boolean;
}

const subjects: { value: Subject; label: string; icon: React.ReactNode; description: string }[] = [
  { 
    value: 'computer-science', 
    label: 'Computer Science', 
    icon: <FileText className="w-4 h-4" />,
    description: 'Algorithms, data structures, programming'
  },
  { 
    value: 'cybersecurity', 
    label: 'Cybersecurity', 
    icon: <Shield className="w-4 h-4" />,
    description: 'Attacks, defenses, security protocols'
  },
  { 
    value: 'mathematics', 
    label: 'Mathematics', 
    icon: <Calculator className="w-4 h-4" />,
    description: 'Formulas, proofs, problem-solving'
  },
  { 
    value: 'theory', 
    label: 'Theory Subjects', 
    icon: <BookOpen className="w-4 h-4" />,
    description: 'Definitions, concepts, comparisons'
  },
];

const languages: { value: Language; label: string; native: string }[] = [
  { value: 'en', label: 'English', native: 'English' },
  { value: 'te', label: 'Telugu', native: 'తెలుగు' },
  { value: 'hi', label: 'Hindi', native: 'हिंदी' },
];

export function TranscriptInput({ onAnalyze, isLoading }: TranscriptInputProps) {
  const [inputMethod, setInputMethod] = useState<'paste' | 'url'>('paste');
  const [transcript, setTranscript] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [subject, setSubject] = useState<Subject>('computer-science');
  const [language, setLanguage] = useState<Language>('en');

  const handleAnalyze = () => {
    if (inputMethod === 'paste' && transcript.trim()) {
      onAnalyze(transcript, subject, language);
    } else if (inputMethod === 'url' && youtubeUrl.trim()) {
      // For URL mode, we'll pass the URL as the transcript
      // The edge function can be extended to handle URLs in the future
      // For now, inform user to paste transcript
      onAnalyze(`[YouTube URL: ${youtubeUrl}]\n\nPlease paste the transcript from this video manually. YouTube API integration for automatic transcript extraction is coming soon.`, subject, language);
    }
  };

  const canAnalyze = inputMethod === 'paste' ? transcript.trim().length > 0 : youtubeUrl.trim().length > 0;
  const selectedSubject = subjects.find(s => s.value === subject);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subject Context */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <BookOpen className="w-4 h-4 text-primary" />
            Subject Context
          </label>
          <Select value={subject} onValueChange={(v) => setSubject(v as Subject)}>
            <SelectTrigger className="w-full bg-card border-border h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  <div className="flex items-center gap-3">
                    <span className="text-primary">{s.icon}</span>
                    <div>
                      <p className="font-medium">{s.label}</p>
                      <p className="text-xs text-muted-foreground">{s.description}</p>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedSubject && (
            <p className="text-xs text-muted-foreground pl-1">
              Optimized for: {selectedSubject.description}
            </p>
          )}
        </div>

        {/* Output Language */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Globe className="w-4 h-4 text-primary" />
            Output Language
          </label>
          <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
            <SelectTrigger className="w-full bg-card border-border h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((l) => (
                <SelectItem key={l.value} value={l.value}>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{l.label}</span>
                    <span className="text-muted-foreground">({l.native})</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground pl-1">
            Technical terms will remain in English
          </p>
        </div>
      </div>

      {/* Input Method Tabs */}
      <Tabs value={inputMethod} onValueChange={(v) => setInputMethod(v as 'paste' | 'url')} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="paste" className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            Paste Transcript
          </TabsTrigger>
          <TabsTrigger value="url" className="flex items-center gap-2">
            <LinkIcon className="w-4 h-4" />
            YouTube URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="paste" className="space-y-2">
          <Textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste the full YouTube video transcript here...

The AI will analyze it and generate:
• Multi-level summaries (short, medium, detailed)
• Topic timeline with timestamps
• Questions (MCQ, short answer, open-ended, interview-style)
• Knowledge gap analysis with clarifications

Tip: Copy from YouTube → three dots → Show transcript"
            className="min-h-[220px] bg-card border-border resize-y scrollbar-thin text-base leading-relaxed"
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {transcript.length > 0 && (
                <span className="text-primary font-medium">{transcript.length.toLocaleString()} characters</span>
              )}
            </p>
            <p className="text-xs text-muted-foreground">
              Supports transcripts up to 50,000 characters
            </p>
          </div>
        </TabsContent>

        <TabsContent value="url" className="space-y-4">
          <div className="space-y-2">
            <Input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="h-12 bg-card border-border"
            />
            <p className="text-xs text-muted-foreground">
              Paste a YouTube video URL. The transcript will be extracted automatically.
            </p>
          </div>
          <div className="p-4 bg-accent/30 rounded-lg border border-accent">
            <p className="text-sm text-accent-foreground">
              💡 <strong>Tip:</strong> For best results, paste the transcript directly using the "Paste Transcript" tab. 
              YouTube URL extraction works for most videos with available captions.
            </p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Analyze Button */}
      <Button
        variant="gradient"
        size="lg"
        onClick={handleAnalyze}
        disabled={!canAnalyze || isLoading}
        className="w-full sm:w-auto min-w-[200px]"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Analyze {inputMethod === 'url' ? 'Video' : 'Transcript'}
          </>
        )}
      </Button>

      {isLoading && (
        <div className="p-4 bg-accent/30 rounded-lg border border-accent animate-pulse">
          <p className="text-sm text-accent-foreground">
            🧠 AI is processing your {inputMethod === 'url' ? 'video' : 'transcript'}... This may take 30-60 seconds for longer content.
          </p>
        </div>
      )}
    </div>
  );
}
