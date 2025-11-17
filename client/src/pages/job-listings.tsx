import { Briefcase } from "lucide-react";
import { jobs } from "@shared/jobs";
import JobCard from "@/components/JobCard";

export default function JobListings() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          <div className="space-y-4 text-center">
            <div className="flex justify-center">
              <div className="rounded-full bg-primary/10 p-4">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight" data-testid="heading-page-title">
              Find Your Dream Job
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-page-description">
              Explore exciting opportunities from top companies. Click on any position to view details and apply.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <footer className="pt-8 text-center">
            <p className="text-sm text-muted-foreground" data-testid="text-footer">
              All companies are equal opportunity employers. We celebrate diversity and are committed to creating inclusive environments.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
