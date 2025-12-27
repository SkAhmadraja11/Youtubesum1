import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, AlignLeft, List } from 'lucide-react';
import type { Summary } from '@/types/education';

interface SummarySectionProps {
  summary: Summary;
}

export function SummarySection({ summary }: SummarySectionProps) {
  return (
    <div className="animate-slide-up">
      <Tabs defaultValue="short" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted/50">
          <TabsTrigger value="short" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">Short</span>
          </TabsTrigger>
          <TabsTrigger value="medium" className="flex items-center gap-2">
            <AlignLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Medium</span>
          </TabsTrigger>
          <TabsTrigger value="detailed" className="flex items-center gap-2">
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">Detailed</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="short" className="mt-4">
          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Quick Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90 leading-relaxed">{summary.short}</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medium" className="mt-4">
          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-foreground">
                <div className="w-2 h-2 rounded-full bg-secondary" />
                Conceptual Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90 leading-relaxed whitespace-pre-line">{summary.medium}</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detailed" className="mt-4 space-y-4">
          {summary.detailed.map((section, index) => (
            <Card key={index} className="border-border bg-card shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 text-foreground">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {index + 1}
                  </span>
                  {section.section}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/90 leading-relaxed">{section.content}</p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
