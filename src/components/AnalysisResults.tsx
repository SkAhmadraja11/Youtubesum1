import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SummarySection } from './SummarySection';
import { TopicsTimeline } from './TopicsTimeline';
import { QuestionsSection } from './QuestionsSection';
import { KnowledgeGapsSection } from './KnowledgeGapsSection';
import { ExportOptions } from './ExportOptions';
import { FileText, Clock, HelpCircle, AlertTriangle } from 'lucide-react';
import type { AnalysisResult } from '@/types/education';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export function AnalysisResults({ result }: AnalysisResultsProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <ExportOptions result={result} />

      <Tabs defaultValue="summary" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50 h-auto p-1">
          <TabsTrigger value="summary" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-3">
            <FileText className="w-4 h-4" />
            <span className="text-xs sm:text-sm">Summaries</span>
          </TabsTrigger>
          <TabsTrigger value="topics" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-3">
            <Clock className="w-4 h-4" />
            <span className="text-xs sm:text-sm">Topics</span>
          </TabsTrigger>
          <TabsTrigger value="questions" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-3">
            <HelpCircle className="w-4 h-4" />
            <span className="text-xs sm:text-sm">Questions</span>
          </TabsTrigger>
          <TabsTrigger value="gaps" className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-3">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-xs sm:text-sm">Gaps</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="mt-6">
          <SummarySection summary={result.summary} />
        </TabsContent>

        <TabsContent value="topics" className="mt-6">
          <TopicsTimeline topics={result.topics} />
        </TabsContent>

        <TabsContent value="questions" className="mt-6">
          <QuestionsSection questions={result.questions} />
        </TabsContent>

        <TabsContent value="gaps" className="mt-6">
          <KnowledgeGapsSection gaps={result.knowledgeGaps} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
