import { Card, CardContent } from '@/components/ui/card';
import { Clock, Lightbulb } from 'lucide-react';
import type { Topic } from '@/types/education';

interface TopicsTimelineProps {
  topics: Topic[];
}

export function TopicsTimeline({ topics }: TopicsTimelineProps) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30" />

        <div className="space-y-4">
          {topics.map((topic, index) => (
            <div key={topic.id} className="relative pl-10">
              {/* Timeline dot */}
              <div className="absolute left-2 top-4 w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                <div className="w-2 h-2 rounded-full bg-primary-foreground" />
              </div>

              <Card className="border-border bg-card shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-md">
                      <Clock className="w-3 h-3" />
                      {topic.timestamp}
                    </span>
                    <h3 className="font-semibold text-foreground">{topic.title}</h3>
                  </div>

                  <p className="text-sm text-foreground/80 mb-3">{topic.explanation}</p>

                  <div className="flex items-start gap-2 p-3 bg-accent/50 rounded-lg">
                    <Lightbulb className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-accent-foreground font-medium">{topic.insight}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
