import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TranscriptInput } from '@/components/TranscriptInput';
import { AnalysisResults } from '@/components/AnalysisResults';
import { Navbar } from '@/components/Navbar';
import { analyzeTranscript } from '@/lib/api/transcript';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { 
  GraduationCap, BookOpen, Sparkles, Brain, Target, Zap, 
  FileText, HelpCircle, AlertTriangle, CheckCircle2, Globe,
  Download, Languages
} from 'lucide-react';
import type { Subject, Language, AnalysisResult } from '@/types/education';

const Index = () => {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async (transcript: string, subject: Subject, language: Language) => {
    setIsLoading(true);
    
    try {
      const response = await analyzeTranscript(transcript, subject, language);
      
      if (!response.success || !response.data) {
        toast.error(response.error || 'Failed to analyze transcript');
        return;
      }
      
      setAnalysisResult(response.data);
      toast.success('Transcript analyzed successfully!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('An error occurred while analyzing the transcript');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    { icon: <FileText className="w-5 h-5" />, label: "Multi-level Summaries", description: "Short, medium & detailed" },
    { icon: <Target className="w-5 h-5" />, label: "Topic Extraction", description: "With timestamps & insights" },
    { icon: <HelpCircle className="w-5 h-5" />, label: "Question Generator", description: "MCQ, short answer, interview" },
    { icon: <CheckCircle2 className="w-5 h-5" />, label: "Difficulty Levels", description: "Easy, medium, hard" },
    { icon: <AlertTriangle className="w-5 h-5" />, label: "Knowledge Gaps", description: "Clarifications & examples" },
    { icon: <Languages className="w-5 h-5" />, label: "Multi-language", description: "English, Telugu, Hindi" },
  ];

  // Show background from profile if set
  const backgroundUrl = profile?.background_url;

  return (
    <div className="min-h-screen bg-background relative">
      {/* Custom Background */}
      {backgroundUrl && (
        <div 
          className="fixed inset-0 z-0 opacity-10"
          style={{
            backgroundImage: `url(${backgroundUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      
      <div className="relative z-10">
        {/* Navbar */}
        <Navbar />
        
        {/* New Analysis button when viewing results */}
        {analysisResult && (
          <div className="container max-w-6xl mx-auto px-4 py-4">
            <button
              onClick={() => setAnalysisResult(null)}
              className="text-sm text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-1"
            >
              ← New Analysis
            </button>
          </div>
        )}

      <main className="container max-w-6xl mx-auto px-4 py-8">
        {!analysisResult ? (
          <>
            {/* Hero Section */}
            <section className="text-center mb-12 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full text-accent-foreground text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Educational Analysis
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                Transform Video Transcripts into
                <span className="block mt-1 bg-gradient-to-r from-[hsl(185,65%,35%)] to-[hsl(200,70%,45%)] bg-clip-text text-transparent">
                  Exam-Ready Learning Material
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Paste any YouTube video transcript and get instant summaries, topic timelines, 
                practice questions, and knowledge gap analysis in multiple languages.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-12 max-w-4xl mx-auto">
                {features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2 p-4 bg-card border border-border rounded-xl text-center shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="text-primary">{feature.icon}</span>
                    <span className="text-xs font-medium text-foreground">{feature.label}</span>
                    <span className="text-[10px] text-muted-foreground">{feature.description}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Input Section */}
            <section className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg">
              <TranscriptInput onAnalyze={handleAnalyze} isLoading={isLoading} />
            </section>

            {/* How It Works */}
            <section className="mt-16 animate-slide-up" style={{ animationDelay: '200ms' }}>
              <h3 className="text-2xl font-bold text-foreground text-center mb-8">How It Works</h3>
              
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  {
                    step: "1",
                    title: "Paste Transcript",
                    description: "Copy the transcript from any YouTube video and paste it here.",
                    icon: <FileText className="w-5 h-5" />
                  },
                  {
                    step: "2",
                    title: "Select Context",
                    description: "Choose subject area and output language for optimized analysis.",
                    icon: <BookOpen className="w-5 h-5" />
                  },
                  {
                    step: "3",
                    title: "AI Analysis",
                    description: "Our AI extracts topics, generates questions, and identifies gaps.",
                    icon: <Brain className="w-5 h-5" />
                  },
                  {
                    step: "4",
                    title: "Learn & Export",
                    description: "Review structured content and export for exam preparation.",
                    icon: <Download className="w-5 h-5" />
                  }
                ].map((item, i) => (
                  <div key={i} className="relative p-6 bg-card border border-border rounded-xl">
                    <div className="absolute -top-3 left-6 w-10 h-10 rounded-full bg-gradient-to-br from-[hsl(185,65%,35%)] to-[hsl(200,70%,45%)] flex items-center justify-center text-white font-bold shadow-md">
                      {item.step}
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-primary">{item.icon}</span>
                        <h4 className="font-semibold text-foreground">{item.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Question Types Info */}
            <section className="mt-16 bg-card border border-border rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-6 text-center">Question Generation Modes</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-accent/30 rounded-xl">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary" />
                    Exam Style
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Theory-focused, descriptive questions designed for formal assessments and written exams.
                  </p>
                </div>
                <div className="p-4 bg-accent/30 rounded-xl">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    Quiz Style
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    MCQs and quick checks for rapid knowledge assessment and self-testing.
                  </p>
                </div>
                <div className="p-4 bg-accent/30 rounded-xl">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-primary" />
                    Revision Style
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Concept recall and interview-oriented questions for thorough revision.
                  </p>
                </div>
              </div>
            </section>
          </>
        ) : (
          <AnalysisResults result={analysisResult} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              EduAI Engine • Transform learning content into structured knowledge
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Globe className="w-3 h-3" /> Multi-language
              </span>
              <span className="flex items-center gap-1">
                <Brain className="w-3 h-3" /> AI-Powered
              </span>
              <span className="flex items-center gap-1">
                <Download className="w-3 h-3" /> Export Ready
              </span>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Index;
