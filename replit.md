# Job Portal Application

## Overview
A professional job portal web application built with React and Express that allows users to browse multiple job listings and submit applications with resume uploads. The application features a clean, modern UI with a multi-job listing grid view and individual job detail pages with integrated application forms.

## Current State
The application is fully functional with 6 different job positions across various roles (Frontend Developer, Backend Engineer, Product Designer, DevOps Engineer, Mobile Developer, Data Scientist). Users can browse jobs, view detailed descriptions, and submit applications with resume uploads.

## Recent Changes (November 17, 2025)
- Implemented complete job portal with multi-job listing grid view
- Created dynamic job detail pages with unique descriptions for 6 positions
- Built application form with file upload (PDF, DOC, DOCX support up to 5MB)
- Implemented backend API with multer for multipart form data handling
- Added proper error handling with Zod validation on backend
- Created beautiful, responsive UI following professional design guidelines
- Added routing between job listings and individual job pages
- Implemented file validation with user-friendly error messages

## Features
### Job Listings
- Grid view displaying all available positions
- Each job card shows company, title, location, type, salary, and preview
- Click any job to view full details and apply

### Job Detail Pages
- Complete job descriptions with responsibilities, requirements, and benefits
- Dynamic content for each position
- Integrated application form
- Smooth scroll-to-apply functionality
- Back navigation to job listings

### Application System
- Form with name, email, phone, and resume upload fields
- Drag-and-drop file upload with visual feedback
- Client-side and server-side validation
- File type validation (PDF, DOC, DOCX only)
- File size limit (5MB maximum)
- Beautiful success confirmation after submission
- Error handling with clear user feedback

### Backend
- Express.js API with multipart form data support
- Multer middleware for file uploads with proper error handling
- Zod schema validation for all form fields
- In-memory storage for applications
- File storage in server/uploads directory
- JSON error responses for all validation failures

## Project Architecture
### Frontend
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- React Hook Form with Zod validation
- Shadcn UI components
- Tailwind CSS for styling
- Lucide React icons

### Backend
- Express.js server
- Multer for file uploads
- Zod for validation
- In-memory storage (MemStorage)
- File system for resume storage

### Data Model
```typescript
JobApplication {
  id: string
  name: string
  email: string
  phone: string
  resumeFilename: string
  resumePath: string
  submittedAt: Date
}

Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  salary: string
  postedDate: string
  description: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
}
```

## Available Jobs
1. **Senior Frontend Developer** - TechCorp Inc. (Remote, $120k-$160k)
2. **Backend Engineer** - DataFlow Systems (San Francisco, $130k-$180k)
3. **Product Designer** - Creative Labs (New York, $110k-$145k)
4. **DevOps Engineer** - CloudNine Tech (Remote Global, $125k-$170k)
5. **Mobile Developer** - AppVenture Inc. (Austin, $115k-$155k)
6. **Data Scientist** - Analytics Pro (Boston, $135k-$175k)

## Routes
- `/` - Job listings page (grid view of all positions)
- `/job/:id` - Individual job detail page with application form

## API Endpoints
- `POST /api/applications` - Submit job application with resume
  - Content-Type: multipart/form-data
  - Fields: name, email, phone, resume (file)
  - Returns: 201 with confirmation or 400/500 with error

- `GET /api/applications` - Get all submitted applications (admin view)

## File Upload Specifications
- Accepted formats: PDF, DOC, DOCX
- Maximum file size: 5MB
- Storage location: server/uploads/
- Filename format: {timestamp}-{random}-{originalname}

## Design Guidelines
The application follows professional job portal design patterns with:
- Clean, trust-inspiring visual design
- Excellent color contrast and accessibility
- Consistent spacing and typography
- Responsive layout (mobile-first approach)
- Professional card-based UI components
- Smooth interactions and hover states
- Clear visual hierarchy
- Intuitive navigation patterns

## User Preferences
None specified yet.

## Testing
End-to-end testing completed successfully covering:
- Job listings grid display
- Navigation to individual job pages
- Form filling and validation
- File upload functionality
- Application submission
- Success confirmation
- Multi-job navigation flow

## Next Steps
Potential enhancements:
- Database persistence (PostgreSQL)
- Admin dashboard to view applications
- Resume download functionality
- Application status tracking
- Email notifications
- Job search and filtering
- More job positions
- Company pages
