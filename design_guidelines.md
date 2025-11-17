# Job Portal Design Guidelines

## Design Approach
**System-Based Design** inspired by professional recruiting platforms like LinkedIn Jobs and Workable, emphasizing clarity, trust, and efficient task completion. This utility-focused application prioritizes information hierarchy and form usability over decorative elements.

## Core Design Elements

### Typography System
- **Headings**: Sans-serif, bold weights (600-700)
  - Job Title: Large, prominent (text-3xl to text-4xl)
  - Section Headers: Medium (text-xl to text-2xl)
  - Form Labels: Regular weight (text-sm, font-medium)
- **Body Text**: Sans-serif, regular weight (400)
  - Job Description: Readable size (text-base, leading-relaxed)
  - Form Help Text: Smaller (text-sm)
- **Font Stack**: System fonts via Tailwind (font-sans)

### Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, and 12 consistently
- Component padding: p-6 to p-8
- Section spacing: space-y-6 or space-y-8
- Form field gaps: gap-4 to gap-6

**Container Strategy**:
- Max-width container: max-w-4xl mx-auto for main content
- Form container: max-w-2xl for optimal form readability
- Responsive padding: px-4 on mobile, px-6 on tablet, px-8 on desktop

### Page Structure

**Job Description Section**:
- Company logo/branding area (if available)
- Job title as primary heading
- Key details row: Location, Job Type, Salary Range (if available) in horizontal pills/badges
- Job description with clear typography hierarchy
- Requirements and responsibilities as formatted lists
- "Apply Now" CTA button prominently placed

**Application Form Section**:
- Clear visual separation from job description (e.g., bordered card or distinct section)
- Form title: "Apply for [Job Title]"
- Field layout: Single column, full-width inputs for optimal mobile UX
- Input fields with consistent height (h-12)
- Labels above inputs with clear hierarchy

### Component Library

**Form Components**:
- Text Inputs: Full-width with rounded borders (rounded-lg), consistent padding (px-4 py-3)
- Phone Input: Standard text input with phone format placeholder
- File Upload: Drag-and-drop zone with dashed border, centered icon and text
  - Upload area minimum height: min-h-32
  - File type indicator: "PDF, DOC, DOCX (Max 5MB)"
  - Selected file display with file name and remove option
- Submit Button: Full-width on mobile, auto-width on desktop (w-full md:w-auto)
  - Substantial padding (px-8 py-3)
  - Rounded corners (rounded-lg)

**Status Indicators**:
- Form validation errors: Small text below fields (text-sm)
- Success message: Card-style confirmation with checkmark icon
- Loading state: Disabled button with loading spinner

**Job Details Components**:
- Info Pills/Badges: Inline elements with rounded-full, px-4 py-2
- Section Dividers: Subtle horizontal rules with my-8 spacing
- Lists: Proper spacing (space-y-2), bullet points for requirements

### Interaction Patterns

**File Upload UX**:
- Drag-and-drop zone that highlights on drag-over
- Click to browse alternative
- File preview showing name, size, and remove option
- Clear error messages for invalid file types/sizes

**Form Validation**:
- Inline validation on blur
- Required field indicators (asterisks)
- Clear error messaging below fields
- All errors visible before submission attempt

**Submission Flow**:
1. Button shows loading state
2. Form disabled during submission
3. Success: Replace form with confirmation message
4. Error: Show error message, keep form editable

### Accessibility Requirements
- All form inputs have associated labels (not placeholders as labels)
- Focus states clearly visible on all interactive elements
- Semantic HTML: `<form>`, `<label>`, proper heading hierarchy
- ARIA labels for file upload zone
- Error messages properly associated with inputs

### Responsive Behavior
- Mobile-first approach
- Single-column layout throughout
- Stack job details pills vertically on mobile
- Touch-friendly tap targets (minimum 44px height)
- Form fields full-width on mobile

### Images
**Hero/Header Area**: Include a professional workspace or office environment image as a banner (optional, can be omitted for cleaner look)
- If used: Subtle, non-distracting background image with overlay
- Height: Moderate (h-48 to h-64)
- Company logo placement if applicable

**No other images needed** - this is a form-focused application where clarity trumps decoration

### Key Design Principles
1. **Trust & Professionalism**: Clean, uncluttered design that inspires confidence
2. **Task Efficiency**: Minimize friction in the application process
3. **Clarity**: Every element has clear purpose and meaning
4. **Accessibility First**: Usable for all applicants regardless of ability