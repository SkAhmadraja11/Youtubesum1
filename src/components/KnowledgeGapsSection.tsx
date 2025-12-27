import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, BookOpen, Lightbulb, Code2 } from 'lucide-react';
import type { KnowledgeGap } from '@/types/education';

interface KnowledgeGapsSectionProps {
  gaps: KnowledgeGap[];
}

export function KnowledgeGapsSection({ gaps }: KnowledgeGapsSectionProps) {
  if (gaps.length === 0) {
    return (
      <Card className="border-border bg-card">
        <CardContent className="p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6 text-success" />
          </div>
          <p className="text-foreground font-medium">No knowledge gaps detected</p>
          <p className="text-sm text-muted-foreground mt-1">
            The video content appears to be well-explained and complete.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center gap-2 p-4 bg-warning/10 rounded-lg border border-warning/20">
        <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />
        <p className="text-sm text-foreground">
          <strong>{gaps.length} potential knowledge gap{gaps.length > 1 ? 's' : ''}</strong> detected. 
          These concepts may need additional clarification.
        </p>
      </div>

      <div className="grid gap-4">
        {gaps.map((gap) => (
          <Card key={gap.id} className="border-border bg-card shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-warning" />
                {gap.term}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{gap.issue}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Definition</span>
                </div>
                <p className="text-sm text-foreground/90">{gap.definition}</p>
              </div>

              <div className="p-4 bg-accent/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-secondary" />
                  <span className="text-sm font-medium text-foreground">Simple Explanation</span>
                </div>
                <p className="text-sm text-foreground/90">{gap.explanation}</p>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Code2 className="w-4 h-4 text-info" />
                  <span className="text-sm font-medium text-foreground">Real-world Example</span>
                </div>
                <p className="text-sm text-foreground/90">{gap.example}</p>
              </div>

              {gap.diagramDescription && (
                <div className="p-4 bg-muted/30 rounded-lg border border-dashed border-border">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                    Diagram Suggestion
                  </p>
                  <p className="text-sm text-foreground/80 italic">{gap.diagramDescription}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
