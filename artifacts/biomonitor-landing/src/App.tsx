import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import LandingPage from '@/pages/LandingPage';
import StudentDashboard from '@/pages/StudentDashboard';
import ImmunologyLesson from '@/pages/ImmunologyLesson';
import AITutorPage from '@/pages/AITutorPage';
import ExamPracticePage from '@/pages/ExamPracticePage';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/dashboard" component={StudentDashboard} />
      <Route path="/lessons/immunology" component={ImmunologyLesson} />
      {/* Alias without the plural so both spellings always work */}
      <Route path="/lesson/immunology" component={ImmunologyLesson} />
      <Route path="/ai-tutor" component={AITutorPage} />
      <Route path="/exam-practice" component={ExamPracticePage} />
      {/* /practice/immunology is an alias used by landing-page CTAs */}
      <Route path="/practice/immunology" component={ExamPracticePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
