import { Briefcase, MapPin, DollarSign, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Job } from "@shared/jobs";

interface JobDescriptionProps {
  job: Job;
  onApplyClick: () => void;
}

export default function JobDescription({ job, onApplyClick }: JobDescriptionProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight" data-testid="text-job-title">
            {job.title}
          </h1>
          <div className="flex flex-wrap gap-3">
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-location">
              <MapPin className="h-4 w-4" />
              {job.location}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-job-type">
              <Briefcase className="h-4 w-4" />
              {job.type}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-salary">
              <DollarSign className="h-4 w-4" />
              {job.salary}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-posted">
              <Clock className="h-4 w-4" />
              {job.postedDate}
            </Badge>
          </div>
        </div>

        <Button 
          size="lg" 
          onClick={onApplyClick}
          className="w-full md:w-auto px-8"
          data-testid="button-apply-top"
        >
          Apply Now
        </Button>
      </div>

      <Separator />

      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold" data-testid="heading-about">About the Role</h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {job.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="heading-responsibilities">Key Responsibilities</h3>
            <ul className="space-y-2 text-base leading-relaxed text-muted-foreground">
              {job.responsibilities.map((responsibility, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="heading-requirements">Requirements</h3>
            <ul className="space-y-2 text-base leading-relaxed text-muted-foreground">
              {job.requirements.map((requirement, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="heading-benefits">What We Offer</h3>
            <ul className="space-y-2 text-base leading-relaxed text-muted-foreground">
              {job.benefits.map((benefit, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-primary mt-1.5">•</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button 
          size="lg" 
          onClick={onApplyClick}
          className="w-full md:w-auto px-8"
          data-testid="button-apply-bottom"
        >
          Apply for This Position
        </Button>
      </div>
    </div>
  );
}
