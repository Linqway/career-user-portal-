import { useRef } from "react";
import { useRoute, Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { getJobById } from "@shared/jobs";
import JobDescription from "@/components/JobDescription";
import ApplicationForm from "@/components/ApplicationForm";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import NotFound from "./not-found";

export default function JobDetail() {
  const [, params] = useRoute("/job/:id");
  const formRef = useRef<HTMLDivElement>(null);

  const job = params?.id ? getJobById(params.id) : undefined;

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!job) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="space-y-8">
          <Link href="/" data-testid="link-back-to-jobs">
            <Button variant="ghost" className="gap-2 -ml-2">
              <ArrowLeft className="h-4 w-4" />
              Back to All Jobs
            </Button>
          </Link>

          <div className="space-y-2">
            <p className="text-sm font-medium text-primary" data-testid="text-company-name">
              {job.company}
            </p>
            <h1 className="sr-only">Job Portal - Apply for {job.title} Position</h1>
          </div>
          
          <JobDescription job={job} onApplyClick={scrollToForm} />
        </div>

        <Separator className="my-12" />

        <div ref={formRef} className="scroll-mt-8">
          <ApplicationForm jobTitle={job.title} />
        </div>

        <footer className="pt-12 pb-6 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer">
            {job.company} is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees.
          </p>
        </footer>
      </div>
    </div>
  );
}
