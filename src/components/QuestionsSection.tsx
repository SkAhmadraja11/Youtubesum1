import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, ChevronDown, ChevronUp, Clock, HelpCircle, MessageSquare, Mic, FileQuestion, Filter } from 'lucide-react';
import type { Question, Difficulty, QuestionMode, QuestionType } from '@/types/education';
import { cn } from '@/lib/utils';

interface QuestionsSectionProps {
  questions: Question[];
}

const difficultyColors: Record<Difficulty, string> = {
  easy: 'bg-easy/10 text-easy border-easy/30',
  medium: 'bg-medium/10 text-medium border-medium/30',
  hard: 'bg-hard/10 text-hard border-hard/30',
};

const typeIcons: Record<QuestionType, React.ReactNode> = {
  mcq: <CheckCircle2 className="w-4 h-4" />,
  'short-answer': <MessageSquare className="w-4 h-4" />,
  'open-ended': <HelpCircle className="w-4 h-4" />,
  interview: <Mic className="w-4 h-4" />,
};

const typeLabels: Record<QuestionType, string> = {
  mcq: 'MCQ',
  'short-answer': 'Short Answer',
  'open-ended': 'Open Ended',
  interview: 'Interview',
};

export function QuestionsSection({ questions }: QuestionsSectionProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [selectedType, setSelectedType] = useState<QuestionType | 'all'>('all');
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
      if (selectedType !== 'all' && q.type !== selectedType) return false;
      return true;
    });
  }, [questions, selectedDifficulty, selectedType]);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedQuestions);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedQuestions(newExpanded);
  };

  const expandAll = () => {
    setExpandedQuestions(new Set(filteredQuestions.map(q => q.id)));
  };

  const collapseAll = () => {
    setExpandedQuestions(new Set());
  };

  const groupedByMode = useMemo(() => ({
    exam: filteredQuestions.filter((q) => q.mode === 'exam'),
    quiz: filteredQuestions.filter((q) => q.mode === 'quiz'),
    revision: filteredQuestions.filter((q) => q.mode === 'revision'),
  }), [filteredQuestions]);

  // Count by type and difficulty
  const counts = useMemo(() => ({
    types: {
      mcq: questions.filter(q => q.type === 'mcq').length,
      'short-answer': questions.filter(q => q.type === 'short-answer').length,
      'open-ended': questions.filter(q => q.type === 'open-ended').length,
      interview: questions.filter(q => q.type === 'interview').length,
    },
    difficulties: {
      easy: questions.filter(q => q.difficulty === 'easy').length,
      medium: questions.filter(q => q.difficulty === 'medium').length,
      hard: questions.filter(q => q.difficulty === 'hard').length,
    },
  }), [questions]);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-border bg-card p-4">
          <p className="text-2xl font-bold text-primary">{questions.length}</p>
          <p className="text-sm text-muted-foreground">Total Questions</p>
        </Card>
        <Card className="border-border bg-card p-4">
          <p className="text-2xl font-bold text-easy">{counts.difficulties.easy}</p>
          <p className="text-sm text-muted-foreground">Easy</p>
        </Card>
        <Card className="border-border bg-card p-4">
          <p className="text-2xl font-bold text-medium">{counts.difficulties.medium}</p>
          <p className="text-sm text-muted-foreground">Medium</p>
        </Card>
        <Card className="border-border bg-card p-4">
          <p className="text-2xl font-bold text-hard">{counts.difficulties.hard}</p>
          <p className="text-sm text-muted-foreground">Hard</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-border bg-card p-4">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-primary" />
          <span className="font-medium text-foreground">Filters</span>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium text-muted-foreground">Difficulty Level</label>
            <div className="flex flex-wrap gap-2">
              {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <Button
                  key={diff}
                  variant={selectedDifficulty === diff ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={cn(
                    diff !== 'all' && selectedDifficulty === diff && difficultyColors[diff]
                  )}
                >
                  {diff === 'all' ? 'All' : diff.charAt(0).toUpperCase() + diff.slice(1)}
                  {diff !== 'all' && (
                    <span className="ml-1 text-xs opacity-70">({counts.difficulties[diff]})</span>
                  )}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2 flex-1">
            <label className="text-sm font-medium text-muted-foreground">Question Type</label>
            <div className="flex flex-wrap gap-2">
              {(['all', 'mcq', 'short-answer', 'open-ended', 'interview'] as const).map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className="flex items-center gap-1"
                >
                  {type !== 'all' && typeIcons[type]}
                  {type === 'all' ? 'All' : typeLabels[type]}
                  {type !== 'all' && (
                    <span className="ml-1 text-xs opacity-70">({counts.types[type]})</span>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Expand/Collapse Controls */}
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={expandAll}>
          Expand All
        </Button>
        <Button variant="ghost" size="sm" onClick={collapseAll}>
          Collapse All
        </Button>
      </div>

      {/* Questions by Mode */}
      <Tabs defaultValue="exam" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted/50">
          <TabsTrigger value="exam" className="flex items-center gap-2">
            <FileQuestion className="w-4 h-4" />
            <span className="hidden sm:inline">Exam Style</span>
            <Badge variant="secondary" className="ml-1">{groupedByMode.exam.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="quiz" className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span className="hidden sm:inline">Quiz Style</span>
            <Badge variant="secondary" className="ml-1">{groupedByMode.quiz.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="revision" className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Revision</span>
            <Badge variant="secondary" className="ml-1">{groupedByMode.revision.length}</Badge>
          </TabsTrigger>
        </TabsList>

        {Object.entries(groupedByMode).map(([mode, modeQuestions]) => (
          <TabsContent key={mode} value={mode} className="mt-4 space-y-3">
            {modeQuestions.length === 0 ? (
              <Card className="border-border bg-card">
                <CardContent className="p-8 text-center text-muted-foreground">
                  No questions match the current filters.
                </CardContent>
              </Card>
            ) : (
              modeQuestions.map((question, index) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  index={index + 1}
                  isExpanded={expandedQuestions.has(question.id)}
                  onToggle={() => toggleExpand(question.id)}
                />
              ))
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

interface QuestionCardProps {
  question: Question;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

function QuestionCard({ question, index, isExpanded, onToggle }: QuestionCardProps) {
  return (
    <Card className="border-border bg-card shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="pb-3 cursor-pointer" onClick={onToggle}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                {index}
              </span>
              <Badge variant="outline" className={cn('border', difficultyColors[question.difficulty])}>
                {question.difficulty}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                {typeIcons[question.type]}
                {typeLabels[question.type]}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {question.timestamp}
              </span>
            </div>
            <p className="font-medium text-foreground leading-relaxed">{question.question}</p>
          </div>
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="pt-0 space-y-4 animate-scale-in">
          {question.options && question.options.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Options:</p>
              <div className="grid gap-2">
                {question.options.map((option, i) => (
                  <div
                    key={i}
                    className={cn(
                      'p-3 rounded-lg border text-sm',
                      option === question.correctAnswer
                        ? 'bg-success/10 border-success/30 text-foreground'
                        : 'bg-muted/30 border-border text-foreground'
                    )}
                  >
                    <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                    {option}
                    {option === question.correctAnswer && (
                      <CheckCircle2 className="w-4 h-4 inline ml-2 text-success" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm font-medium text-foreground mb-1">✓ Correct Answer:</p>
            <p className="text-sm text-foreground/90">{question.correctAnswer}</p>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <p className="text-sm font-medium text-foreground mb-1">💡 Explanation:</p>
            <p className="text-sm text-foreground/80">{question.explanation}</p>
          </div>

          <p className="text-xs text-muted-foreground flex items-center gap-1">
            📚 Topic: {question.topic}
          </p>
        </CardContent>
      )}
    </Card>
  );
}
