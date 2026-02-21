import { useState } from 'react'
import './index.css'

interface Course {
  id: number
  title: string
  description: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  price: number
  icon: string
}

interface PricingPlan {
  id: number
  name: string
  price: string
  features: string[]
  popular?: boolean
}

const courses: Course[] = [
  {
    id: 1,
    title: 'Web Development Fundamentals',
    description: 'Learn HTML, CSS, and modern web development basics from scratch.',
    level: 'Beginner',
    duration: '12 hours',
    price: 49,
    icon: '🌐'
  },
  {
    id: 2,
    title: 'JavaScript Mastery',
    description: 'Master JavaScript from fundamentals to advanced concepts and patterns.',
    level: 'Intermediate',
    duration: '20 hours',
    price: 79,
    icon: '⚡'
  },
  {
    id: 3,
    title: 'React & Next.js',
    description: 'Build modern web applications with React and Next.js framework.',
    level: 'Intermediate',
    duration: '25 hours',
    price: 99,
    icon: '⚛️'
  },
  {
    id: 4,
    title: 'TypeScript Essentials',
    description: 'Add type safety to your JavaScript projects with TypeScript.',
    level: 'Beginner',
    duration: '15 hours',
    price: 59,
    icon: '🔷'
  },
  {
    id: 5,
    title: 'Full-Stack Development',
    description: 'Complete full-stack development with Node.js, databases, and deployment.',
    level: 'Advanced',
    duration: '40 hours',
    price: 149,
    icon: '🚀'
  },
  {
    id: 6,
    title: 'Python for Beginners',
    description: 'Start your coding journey with Python programming fundamentals.',
    level: 'Beginner',
    duration: '10 hours',
    price: 39,
    icon: '🐍'
  }
]

const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: 'Starter',
    price: '$29/mo',
    features: [
      'Access to 3 courses',
      'Basic coding exercises',
      'Community forum access',
      'Email support'
    ]
  },
  {
    id: 2,
    name: 'Pro',
    price: '$59/mo',
    features: [
      'Access to all courses',
      'Advanced coding exercises',
      'Project reviews',
      'Priority support',
      'Certificates',
      'Offline downloads'
    ],
    popular: true
  },
  {
    id: 3,
    name: 'Enterprise',
    price: '$99/mo',
    features: [
      'Everything in Pro',
      '1-on-1 mentoring',
      'Custom learning path',
      'Team management',
      'API access',
      'White-label options'
    ]
  }
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [formSubmitted, setFormSubmitted] = useState(false)

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const handleEnroll = (course: Course) => {
    alert(`Thank you for your interest in "${course.title}"! We'll redirect you to the enrollment page.`)
  }

  const validateForm = () => {
    const errors: { name?: string; email?: string; message?: string } = {}
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email'
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Message is required'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      setFormSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setFormSubmitted(false), 5000)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const getLevelBadgeClass = (level: string) => {
    switch (level) {
      case 'Beginner': return 'badge-beginner'
      case 'Intermediate': return 'badge-intermediate'
      case 'Advanced': return 'badge-advanced'
      default: return ''
    }
  }

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <a href="#home" className="logo" onClick={(e) => scrollToSection(e, 'home')}>
            TalkNTech
          </a>
          
          <nav className="nav">
            <a href="#home" className="nav-link" onClick={(e) => scrollToSection(e, 'home')}>Home</a>
            <a href="#courses" className="nav-link" onClick={(e) => scrollToSection(e, 'courses')}>Courses</a>
            <a href="#about" className="nav-link" onClick={(e) => scrollToSection(e, 'about')}>About</a>
            <a href="#pricing" className="nav-link" onClick={(e) => scrollToSection(e, 'pricing')}>Pricing</a>
            <a href="#contact" className="nav-link" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
          </nav>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        <nav className={`mobile-nav ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link" onClick={(e) => scrollToSection(e, 'home')}>Home</a>
          <a href="#courses" className="nav-link" onClick={(e) => scrollToSection(e, 'courses')}>Courses</a>
          <a href="#about" className="nav-link" onClick={(e) => scrollToSection(e, 'about')}>About</a>
          <a href="#pricing" className="nav-link" onClick={(e) => scrollToSection(e, 'pricing')}>Pricing</a>
          <a href="#contact" className="nav-link" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title animate-fade-in">
              Master Coding with <span>TalkNTech</span>
            </h1>
            <p className="hero-description animate-fade-in animate-delay-1">
              Your journey to becoming a professional developer starts here. 
              Learn from industry experts with hands-on projects and real-world skills.
            </p>
            <div className="hero-buttons animate-fade-in animate-delay-2">
              <button className="btn btn-primary" onClick={() => {
                document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })
              }}>
                Get Started
              </button>
              <button className="btn btn-secondary" onClick={() => {
                document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })
              }}>
                View Courses
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="section">
        <div className="container">
          <h2 className="section-title">Our Courses</h2>
          <p className="section-subtitle">
            Start learning today with our comprehensive coding courses
          </p>
          
          <div className="courses-grid">
            {courses.map((course, index) => (
              <div key={course.id} className={`course-card animate-fade-in animate-delay-${index + 1}`}>
                <div className="course-icon">{course.icon}</div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <div className="course-meta">
                  <span className={`course-badge ${getLevelBadgeClass(course.level)}`}>
                    {course.level}
                  </span>
                  <span className="course-duration">{course.duration}</span>
                </div>
                <div className="course-footer">
                  <span className="course-price">${course.price}</span>
                  <button className="btn btn-primary btn-small" onClick={() => handleEnroll(course)}>
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Why Choose TalkNTech?</h2>
              <p>
                We're dedicated to helping you achieve your coding goals with 
                high-quality, hands-on courses designed by industry professionals.
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Expert Instructors</h4>
                    <p>Learn from professionals with years of industry experience</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Hands-On Projects</h4>
                    <p>Build real-world applications to strengthen your portfolio</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Flexible Learning</h4>
                    <p>Study at your own pace, anytime, anywhere</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <div className="feature-text">
                    <h4>Career Support</h4>
                    <p>Get guidance for your job search and career growth</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image">
              💻
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="container">
          <h2 className="section-title">Simple Pricing</h2>
          <p className="section-subtitle">
            Choose the plan that works best for you
          </p>
          
          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <span className="popular-badge">Most Popular</span>}
                <h3 className="pricing-name">{plan.name}</h3>
                <div className="pricing-price">
                  {plan.price.split('/')[0]}
                  <span>/{plan.price.split('/')[1]}</span>
                </div>
                <ul className="pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="pricing-feature">{feature}</li>
                  ))}
                </ul>
                <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have questions? We'd love to hear from you
          </p>
          
          <div className="contact-content">
            <form className="contact-form" onSubmit={handleSubmit}>
              {formSubmitted && (
                <div className="form-success">
                  Thank you! Your message has been sent successfully. We'll get back to you soon!
                </div>
              )}
              
              <div className="form-group">
                <label className="form-label" htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={`form-input ${formErrors.name ? 'error' : ''}`}
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                {formErrors.name && <span className="form-error">{formErrors.name}</span>}
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`form-input ${formErrors.email ? 'error' : ''}`}
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {formErrors.email && <span className="form-error">{formErrors.email}</span>}
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-textarea ${formErrors.message ? 'error' : ''}`}
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleInputChange}
                />
                {formErrors.message && <span className="form-error">{formErrors.message}</span>}
              </div>
              
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <a href="#home" className="logo" onClick={(e) => scrollToSection(e, 'home')}>
                TalkNTech
              </a>
              <p>
                Empowering the next generation of developers with 
                quality coding education.
              </p>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-title">Quick Links</h4>
              <nav className="footer-links">
                <a href="#courses" className="footer-link" onClick={(e) => scrollToSection(e, 'courses')}>Courses</a>
                <a href="#about" className="footer-link" onClick={(e) => scrollToSection(e, 'about')}>About Us</a>
                <a href="#pricing" className="footer-link" onClick={(e) => scrollToSection(e, 'pricing')}>Pricing</a>
                <a href="#contact" className="footer-link" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a>
              </nav>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-title">Legal</h4>
              <nav className="footer-links">
                <a href="#" className="footer-link">Privacy Policy</a>
                <a href="#" className="footer-link">Terms of Service</a>
                <a href="#" className="footer-link">Cookie Policy</a>
              </nav>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} TalkNTech. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
