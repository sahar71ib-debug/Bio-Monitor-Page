import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ArrowLeft, PlayCircle, RefreshCcw, CheckCircle2 } from 'lucide-react';

function readLessonState() {
  try {
    const complete = localStorage.getItem('biomonitor-immunology-complete') === 'true';
    const lastStageRaw = localStorage.getItem('biomonitor-immunology-last-stage');
    const visitedRaw = localStorage.getItem('biomonitor-immunology-visited-stages');
    const lastStage = lastStageRaw !== null ? parseInt(lastStageRaw, 10) : null;
    const visitedSize = visitedRaw ? (JSON.parse(visitedRaw) as number[]).length : 0;
    // "started" = student has visited at least 2 stages, or completed the lesson
    const hasStarted = complete || (lastStage !== null && visitedSize > 1);
    return { complete, hasStarted, lastStage: lastStage ?? 0, visitedSize };
  } catch {
    return { complete: false, hasStarted: false, lastStage: 0, visitedSize: 0 };
  }
}

export default function StudentDashboard() {
  const [, navigate] = useLocation();
  const [lesson] = useState(readLessonState);

  const progressPct = lesson.complete
    ? 100
    : Math.round((lesson.visitedSize / 9) * 100);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <span className="font-display font-bold text-foreground">BioMonitor AI</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground gap-1.5"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-12">
        {/* Title */}
        <div className="mb-10">
          <h1 className="font-display text-3xl font-bold text-foreground mb-1">
            Student Dashboard
          </h1>
          <p className="text-muted-foreground text-base">Welcome to BioMonitor AI</p>
        </div>

        {/* Lessons heading */}
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          Your Lessons
        </h2>

        {/* Immunology lesson card */}
        <Card className="max-w-sm border border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3 mb-1">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <CardTitle className="text-base font-semibold text-foreground leading-tight">
                  Immunology Lesson
                </CardTitle>
                {lesson.hasStarted && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {lesson.complete ? 'Completed' : `${progressPct}% explored`}
                  </p>
                )}
              </div>
              {lesson.complete && (
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
              )}
            </div>

            {/* Progress bar — only when lesson has been started */}
            {lesson.hasStarted && (
              <div className="mt-2">
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}
          </CardHeader>

          <CardContent className="pt-0 space-y-2">
            {lesson.hasStarted ? (
              <>
                {/* Continue — resumes at the last visited stage */}
                <Button
                  className="w-full rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity gap-2"
                  onClick={() => navigate('/lessons/immunology?mode=continue')}
                >
                  <PlayCircle className="h-4 w-4" />
                  Continue Lesson
                </Button>

                {/* View again — starts from stage 0, keeps saved score */}
                <Button
                  variant="outline"
                  className="w-full rounded-lg border-border/60 text-foreground font-medium hover:bg-muted/50 gap-2"
                  onClick={() => navigate('/lessons/immunology?mode=review')}
                >
                  <RefreshCcw className="h-4 w-4" />
                  View Lesson Again
                </Button>
              </>
            ) : (
              <Button
                className="w-full rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity gap-2"
                onClick={() => navigate('/lessons/immunology')}
              >
                <PlayCircle className="h-4 w-4" />
                Start Lesson
              </Button>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
