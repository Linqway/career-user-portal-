import { Briefcase, MapPin, DollarSign, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import type { Job } from "@shared/jobs";

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link href={`/job/${job.id}`} data-testid={`link-job-${job.id}`}>
      <Card className="hover-elevate active-elevate-2 cursor-pointer h-full transition-all">
        <CardHeader className="space-y-3">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary" data-testid={`text-company-${job.id}`}>
              {job.company}
            </p>
            <CardTitle className="text-xl" data-testid={`text-title-${job.id}`}>
              {job.title}
            </CardTitle>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs" data-testid={`badge-location-${job.id}`}>
              <MapPin className="h-3 w-3 mr-1" />
              {job.location}
            </Badge>
            <Badge variant="secondary" className="text-xs" data-testid={`badge-type-${job.id}`}>
              <Briefcase className="h-3 w-3 mr-1" />
              {job.type}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <CardDescription className="line-clamp-3" data-testid={`text-description-${job.id}`}>
            {job.description}
          </CardDescription>
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1 text-sm font-medium text-foreground">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <span data-testid={`text-salary-${job.id}`}>{job.salary}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span data-testid={`text-posted-${job.id}`}>{job.postedDate}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
