export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedDate: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const jobs: Job[] = [
  {
    id: "senior-frontend-developer",
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "Remote (US)",
    type: "Full-Time",
    salary: "$120k - $160k",
    postedDate: "Posted 3 days ago",
    description: "We're looking for a talented Senior Frontend Developer to join our growing engineering team at TechCorp. You'll be working on cutting-edge web applications that serve millions of users worldwide. This role offers the opportunity to work with modern technologies, collaborate with a world-class team, and make a significant impact on our product.",
    responsibilities: [
      "Design and implement responsive, high-performance web applications using React and TypeScript",
      "Collaborate with designers, product managers, and backend engineers to deliver exceptional user experiences",
      "Write clean, maintainable, and well-tested code following best practices and coding standards",
      "Mentor junior developers and contribute to technical decisions and architecture",
      "Optimize applications for maximum speed and scalability"
    ],
    requirements: [
      "5+ years of professional experience in frontend development",
      "Expert knowledge of React, TypeScript, and modern JavaScript (ES6+)",
      "Strong understanding of HTML5, CSS3, and responsive design principles",
      "Experience with state management libraries (Redux, MobX, or similar)",
      "Familiarity with build tools and bundlers (Webpack, Vite, etc.)",
      "Excellent problem-solving skills and attention to detail",
      "Strong communication and collaboration skills"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Flexible remote work options",
      "Professional development budget for courses and conferences",
      "Generous PTO and parental leave policies",
      "Latest equipment and tools to do your best work"
    ]
  },
  {
    id: "backend-engineer",
    title: "Backend Engineer",
    company: "DataFlow Systems",
    location: "San Francisco, CA",
    type: "Full-Time",
    salary: "$130k - $180k",
    postedDate: "Posted 1 week ago",
    description: "Join DataFlow Systems as a Backend Engineer and help build scalable, distributed systems that power our real-time data processing platform. You'll work with cutting-edge technologies and solve complex engineering challenges at scale.",
    responsibilities: [
      "Design and develop scalable backend services and APIs using Node.js and Python",
      "Build and maintain microservices architecture for high-availability systems",
      "Optimize database performance and implement efficient data models",
      "Collaborate with frontend teams to design and implement RESTful and GraphQL APIs",
      "Implement monitoring, logging, and alerting solutions for production systems"
    ],
    requirements: [
      "4+ years of backend development experience",
      "Strong proficiency in Node.js, Python, or Go",
      "Experience with SQL and NoSQL databases (PostgreSQL, MongoDB, Redis)",
      "Knowledge of microservices architecture and containerization (Docker, Kubernetes)",
      "Understanding of message queues and event-driven architectures",
      "Experience with cloud platforms (AWS, GCP, or Azure)",
      "Strong algorithmic and problem-solving skills"
    ],
    benefits: [
      "Competitive compensation with stock options",
      "Full health benefits and 401k matching",
      "Hybrid work arrangement (2 days in office)",
      "Annual learning and development stipend",
      "Catered lunches and snacks in office",
      "Team offsites and company events"
    ]
  },
  {
    id: "product-designer",
    title: "Product Designer",
    company: "Creative Labs",
    location: "New York, NY",
    type: "Full-Time",
    salary: "$110k - $145k",
    postedDate: "Posted 5 days ago",
    description: "Creative Labs is seeking a talented Product Designer to craft beautiful, intuitive user experiences for our suite of creative tools. You'll work closely with product managers and engineers to bring innovative design solutions to life.",
    responsibilities: [
      "Create user-centered designs for web and mobile applications",
      "Conduct user research and usability testing to inform design decisions",
      "Develop wireframes, prototypes, and high-fidelity mockups",
      "Maintain and evolve our design system for consistency across products",
      "Collaborate with engineering teams to ensure pixel-perfect implementation"
    ],
    requirements: [
      "3+ years of product design experience",
      "Strong portfolio demonstrating UX/UI design expertise",
      "Proficiency in Figma, Sketch, or similar design tools",
      "Understanding of design systems and component-based design",
      "Knowledge of frontend technologies (HTML, CSS) is a plus",
      "Excellent visual design skills with attention to typography and color",
      "Strong communication and presentation abilities"
    ],
    benefits: [
      "Competitive salary and bonus structure",
      "Premium health, dental, and vision coverage",
      "Flexible work schedule with remote Fridays",
      "Annual design conference budget",
      "Modern office in Manhattan with standing desks",
      "Unlimited vacation policy"
    ]
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    company: "CloudNine Tech",
    location: "Remote (Global)",
    type: "Full-Time",
    salary: "$125k - $170k",
    postedDate: "Posted 2 days ago",
    description: "CloudNine Tech is looking for an experienced DevOps Engineer to join our infrastructure team. You'll be responsible for building and maintaining our cloud infrastructure, CI/CD pipelines, and deployment automation.",
    responsibilities: [
      "Design and manage cloud infrastructure using Infrastructure as Code (Terraform, CloudFormation)",
      "Build and maintain CI/CD pipelines for automated testing and deployment",
      "Implement monitoring, logging, and alerting systems for production environments",
      "Optimize system performance, reliability, and cost efficiency",
      "Collaborate with development teams to improve deployment processes and developer experience"
    ],
    requirements: [
      "3+ years of DevOps or Site Reliability Engineering experience",
      "Strong knowledge of AWS, GCP, or Azure cloud platforms",
      "Experience with containerization and orchestration (Docker, Kubernetes)",
      "Proficiency in scripting languages (Python, Bash, or similar)",
      "Experience with CI/CD tools (Jenkins, GitLab CI, GitHub Actions)",
      "Understanding of networking, security, and infrastructure best practices",
      "Strong troubleshooting and problem-solving skills"
    ],
    benefits: [
      "Fully remote position with flexible hours",
      "Competitive salary and performance bonuses",
      "Comprehensive health insurance",
      "Home office setup allowance",
      "Professional certification reimbursement",
      "Annual company retreat"
    ]
  },
  {
    id: "mobile-developer",
    title: "Mobile Developer (iOS/Android)",
    company: "AppVenture Inc.",
    location: "Austin, TX",
    type: "Full-Time",
    salary: "$115k - $155k",
    postedDate: "Posted 4 days ago",
    description: "AppVenture is seeking a skilled Mobile Developer to build and enhance our mobile applications for iOS and Android. You'll work on features that delight millions of users and push the boundaries of mobile technology.",
    responsibilities: [
      "Develop and maintain native mobile applications for iOS and Android",
      "Implement new features and improve existing functionality based on user feedback",
      "Write clean, maintainable code with comprehensive test coverage",
      "Collaborate with designers to implement beautiful, responsive UI",
      "Optimize app performance and ensure smooth user experience"
    ],
    requirements: [
      "4+ years of mobile development experience",
      "Strong proficiency in Swift/Objective-C for iOS or Kotlin/Java for Android",
      "Experience with React Native or Flutter is a plus",
      "Understanding of mobile UI/UX patterns and best practices",
      "Knowledge of RESTful APIs and mobile backend integration",
      "Experience with app store submission and release processes",
      "Strong debugging and performance optimization skills"
    ],
    benefits: [
      "Competitive salary with equity options",
      "Full benefits package including health and dental",
      "Flexible hybrid work model",
      "Latest mobile devices for testing",
      "Annual tech conference attendance",
      "Collaborative and innovative team environment"
    ]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    company: "Analytics Pro",
    location: "Boston, MA",
    type: "Full-Time",
    salary: "$135k - $175k",
    postedDate: "Posted 1 day ago",
    description: "Analytics Pro is looking for a talented Data Scientist to help our clients derive insights from complex datasets. You'll work on machine learning models, data analysis, and visualization projects across various industries.",
    responsibilities: [
      "Develop and deploy machine learning models to solve business problems",
      "Analyze large datasets to extract meaningful insights and patterns",
      "Create data visualizations and dashboards for stakeholders",
      "Collaborate with engineering teams to productionize ML models",
      "Stay current with latest developments in ML and data science"
    ],
    requirements: [
      "3+ years of data science experience",
      "Strong proficiency in Python and data science libraries (pandas, scikit-learn, TensorFlow)",
      "Experience with SQL and working with large datasets",
      "Knowledge of statistics and machine learning algorithms",
      "Experience with data visualization tools (Tableau, PowerBI, or similar)",
      "Strong analytical and problem-solving skills",
      "Master's or PhD in Computer Science, Statistics, or related field preferred"
    ],
    benefits: [
      "Highly competitive compensation package",
      "Comprehensive health and wellness benefits",
      "Flexible work arrangements",
      "Continuous learning and development opportunities",
      "Collaborative and data-driven culture",
      "401k with employer matching"
    ]
  }
];

export function getJobById(id: string): Job | undefined {
  return jobs.find(job => job.id === id);
}
