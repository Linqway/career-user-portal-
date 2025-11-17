import { Briefcase, MapPin, DollarSign, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface JobDescriptionProps {
  onApplyClick: () => void;
}

export default function JobDescription({ onApplyClick }: JobDescriptionProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight" data-testid="text-job-title">
            Senior Frontend Developer
          </h1>
          <div className="flex flex-wrap gap-3">
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-location">
              <MapPin className="h-4 w-4" />
              Remote (US)
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-job-type">
              <Briefcase className="h-4 w-4" />
              Full-Time
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-salary">
              <DollarSign className="h-4 w-4" />
              $120k - $160k
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-2 px-4 py-2" data-testid="badge-posted">
              <Clock className="h-4 w-4" />
              Posted 3 days ago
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
              We're looking for a talented Senior Frontend Developer to join our growing engineering team at TechCorp. 
              You'll be working on cutting-edge web applications that serve millions of users worldwide. This role offers 
              the opportunity to work with modern technologies, collaborate with a world-class team, and make a significant 
              impact on our product.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="heading-responsibilities">Key Responsibilities</h3>
            <ul className="space-y-2 text-base leading-relaxed text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Design and implement responsive, high-performance web applications using React and TypeScript</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Collaborate with designers, product managers, and backend engineers to deliver exceptional user experiences</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Write clean, maintainable, and well-tested code following best practices and coding standards</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Mentor junior developers and contribute to technical decisions and architecture</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Optimize applications for maximum speed and scalability</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="heading-requirements">Requirements</h3>
            <ul className="space-y-2 text-base leading-relaxed text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>5+ years of professional experience in frontend development</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Expert knowledge of React, TypeScript, and modern JavaScript (ES6+)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Strong understanding of HTML5, CSS3, and responsive design principles</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Experience with state management libraries (Redux, MobX, or similar)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Familiarity with build tools and bundlers (Webpack, Vite, etc.)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Excellent problem-solving skills and attention to detail</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Strong communication and collaboration skills</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold" data-testid="heading-benefits">What We Offer</h3>
            <ul className="space-y-2 text-base leading-relaxed text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Competitive salary and equity package</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Comprehensive health, dental, and vision insurance</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Flexible remote work options</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Professional development budget for courses and conferences</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Generous PTO and parental leave policies</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1.5">•</span>
                <span>Latest equipment and tools to do your best work</span>
              </li>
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
