import { useRef } from "react";
import JobDescription from "@/components/JobDescription";
import ApplicationForm from "@/components/ApplicationForm";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary" data-testid="text-company-name">
              TechCorp Inc.
            </p>
            <h1 className="sr-only">Job Portal - Apply for Senior Frontend Developer Position</h1>
          </div>
          
          <JobDescription onApplyClick={scrollToForm} />
        </div>

        <Separator className="my-12" />

        <div ref={formRef} className="scroll-mt-8">
          <ApplicationForm />
        </div>

        <footer className="pt-12 pb-6 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer">
            TechCorp is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees.
          </p>
        </footer>
      </div>
    </div>
  );
}
