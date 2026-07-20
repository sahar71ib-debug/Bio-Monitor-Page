import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ArrowLeft, ChevronRight } from 'lucide-react';

export default function StudentDashboard() {
  const [, navigate] = useLocation();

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
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-base font-semibold text-foreground leading-tight">
                Immunology Lesson
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Button
              className="w-full rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity gap-2"
              onClick={() => navigate('/lessons/immunology')}
            >
              Open Lesson
              <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
