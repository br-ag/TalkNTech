# TalkNTech - Coding Course Site Specification

## 1. Project Overview
- **Project Name**: TalkNTech
- **Type**: Single Page Application (React + TypeScript)
- **Core Functionality**: A coding course platform showcasing courses, lessons, pricing, and contact information
- **Target Users**: Aspiring developers and programmers looking to learn coding skills

## 2. UI/UX Specification

### Layout Structure
- **Header**: Fixed navigation with logo and menu links
- **Hero Section**: Full-width banner with CTA
- **Courses Section**: Grid of course cards
- **About Section**: Company information
- **Pricing Section**: Pricing tiers
- **Contact Section**: Contact form
- **Footer**: Links and copyright

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary Blue**: #3B82F6
- **Primary Purple**: #8B5CF6
- **Dark Blue**: #1E3A8A
- **Light Purple**: #A78BFA
- **Background Dark**: #0F172A
- **Background Card**: #1E293B
- **Text Primary**: #F8FAFC
- **Text Secondary**: #94A3B8
- **Accent Gradient**: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)

#### Typography
- **Font Family**: "Inter", sans-serif
- **Headings**: Bold, tracking-tight
- **H1**: 48px (mobile: 36px)
- **H2**: 36px (mobile: 28px)
- **H3**: 24px (mobile: 20px)
- **Body**: 16px
- **Small**: 14px

#### Spacing System
- Base unit: 4px
- Section padding: 80px vertical, 24px horizontal
- Card padding: 24px
- Component gap: 16px

#### Visual Effects
- Card hover: translateY(-4px) with box-shadow
- Button hover: brightness(1.1) with scale(1.02)
- Gradient backgrounds on hero and accent elements
- Smooth transitions: 0.3s ease

### Components

#### Header
- Logo (TalkNTech with gradient text)
- Navigation links: Home, Courses, About, Pricing, Contact
- Mobile hamburger menu
- Sticky on scroll with backdrop blur

#### Hero Section
- Large heading with gradient accent
- Subheading describing the platform
- Two CTA buttons: "Get Started" (primary), "View Courses" (secondary outline)
- Abstract code pattern background

#### Course Cards
- Course thumbnail/icon
- Course title
- Description
- Level badge (Beginner/Intermediate/Advanced)
- Duration
- Price
- "Enroll Now" button

#### Pricing Cards
- Plan name
- Price with period
- Feature list with checkmarks
- CTA button
- Popular badge on middle tier

#### Contact Form
- Name input
- Email input
- Message textarea
- Submit button
- Form validation

#### Footer
- Logo
- Navigation links
- Social media icons
- Copyright text

## 3. Functionality Specification

### Core Features
1. **Navigation**: Smooth scroll to sections, mobile menu toggle
2. **Course Display**: 6 courses with details and enrollment buttons
3. **Pricing**: 3 pricing tiers with feature comparison
4. **Contact Form**: Functional form with validation
5. **Responsive Design**: Fully responsive across all breakpoints

### User Interactions
- Click navigation → smooth scroll to section
- Click hamburger → toggle mobile menu
- Hover cards → lift animation
- Click buttons → visual feedback
- Submit form → validation and success message
- Click "Enroll Now" → alert with course info

### Data Handling
- Static course data in TypeScript
- Form state management with React useState
- Form validation on submit

### Edge Cases
- Empty form submission → show validation errors
- Invalid email format → show error message
- Mobile menu open → close on navigation click

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Blue and purple gradient theme throughout
- [ ] All text is readable (proper contrast)
- [ ] Cards have hover effects
- [ ] Mobile menu works
- [ ] Responsive on all screen sizes
- [ ] Smooth animations on interactions

### Functional Checkpoints
- [ ] All navigation links work
- [ ] All buttons are clickable with feedback
- [ ] Contact form validates and shows success
- [ ] Course enrollment buttons work
- [ ] Mobile menu toggles correctly

### Technical Checkpoints
- [ ] Built with React + TypeScript + Vite
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Vercel-ready (static export or compatible)

## 5. Pages Structure

Single-page application with sections:
1. **#home** - Hero section
2. **#courses** - Course listings
3. **#about** - About section
4. **#pricing** - Pricing tiers
5. **#contact** - Contact form

## 6. Course Content

1. **Web Development Fundamentals** - Beginner - $49 - 12 hours
2. **JavaScript Mastery** - Intermediate - $79 - 20 hours
3. **React & Next.js** - Intermediate - $99 - 25 hours
4. **TypeScript Essentials** - Beginner - $59 - 15 hours
5. **Full-Stack Development** - Advanced - $149 - 40 hours
6. **Python for Beginners** - Beginner - $39 - 10 hours
