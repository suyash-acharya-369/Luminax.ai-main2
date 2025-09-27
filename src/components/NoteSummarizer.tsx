import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Brain, FileText, Sparkles, Clock, Target, CheckCircle, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { summarizeNotes, SummaryResult } from "@/services/noteSummarizerService";

const NoteSummarizer = () => {
  const [notes, setNotes] = useState('');
  const [subject, setSubject] = useState('');
  const [summaryType, setSummaryType] = useState<'brief' | 'detailed' | 'key-points'>('brief');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SummaryResult | null>(null);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!notes.trim()) {
      toast({
        title: "Error",
        description: "Please enter some notes to summarize.",
        variant: "destructive",
      });
      return;
    }

    if (notes.length < 10) {
      toast({
        title: "Error", 
        description: "Notes must be at least 10 characters long.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await summarizeNotes({
        notes: notes.trim(),
        summaryType,
        subject: subject || 'General',
      });

      setResult(result);
      
      toast({
        title: "Success",
        description: "Your notes have been summarized successfully!",
      });
    } catch (error) {
      console.error('Error summarizing notes:', error);
      toast({
        title: "Error",
        description: "Failed to summarize notes. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setNotes('');
    setSubject('');
    setResult(null);
  };

  const getSummaryTypeIcon = (type: string) => {
    switch (type) {
      case 'brief':
        return <FileText className="w-4 h-4" />;
      case 'detailed':
        return <Brain className="w-4 h-4" />;
      case 'key-points':
        return <Target className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getSummaryTypeColor = (type: string) => {
    switch (type) {
      case 'brief':
        return 'bg-blue-500';
      case 'detailed':
        return 'bg-purple-500';
      case 'key-points':
        return 'bg-green-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">
          AI Note{" "}
          <span className="gradient-secondary bg-clip-text text-transparent">
            Summarizer
          </span>
        </h2>
        <p className="text-muted-foreground">
          Transform your notes into concise summaries with AI-powered analysis
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              Input Your Notes
            </CardTitle>
            <CardDescription>
              Paste your study notes and let AI create a perfect summary
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject (Optional)</label>
              <Input
                placeholder="e.g., Mathematics, Physics, Biology"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Summary Type</label>
              <Select value={summaryType} onValueChange={(value: any) => setSummaryType(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brief">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Brief Summary
                    </div>
                  </SelectItem>
                  <SelectItem value="detailed">
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4" />
                      Detailed Analysis
                    </div>
                  </SelectItem>
                  <SelectItem value="key-points">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Key Points Only
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Your Notes</label>
              <Textarea
                placeholder="Paste your study notes here... (minimum 10 characters)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="min-h-[200px]"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{notes.length} characters</span>
                <span>{notes.split(' ').filter(word => word.length > 0).length} words</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSummarize}
                disabled={isLoading || notes.length < 10}
                className="flex-1 gradient-primary glow-primary"
              >
                {isLoading ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Summarize Notes
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={handleClear}
                disabled={isLoading}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="space-y-4">
          {result ? (
            <>
              {/* Summary Card */}
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      {getSummaryTypeIcon(result.summaryType)}
                      AI Summary
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getSummaryTypeColor(result.summaryType)} text-white`}>
                        {result.summaryType.charAt(0).toUpperCase() + result.summaryType.slice(1)}
                      </Badge>
                      <Badge variant="outline">
                        {result.confidence}% confidence
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>
                    Generated for {result.subject} • {result.wordCount} words • {result.originalLength} characters
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-wrap text-foreground">
                      {result.summary}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Points Card */}
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-secondary" />
                    Key Points
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Study Suggestions Card */}
              <Card className="gradient-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-warning" />
                    Study Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {result.studySuggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm">{suggestion}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div>
                    <h4 className="font-medium mb-2">Related Topics</h4>
                    <div className="flex flex-wrap gap-2">
                      {result.relatedTopics.map((topic, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="gradient-card border-border/50">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Brain className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Ready to Summarize</h3>
                <p className="text-muted-foreground">
                  Enter your notes in the left panel and click "Summarize Notes" to get started.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteSummarizer;
