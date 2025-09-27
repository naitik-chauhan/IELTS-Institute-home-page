# Excellence IELTS Institute Homepage

A modern, responsive homepage for a fictional IELTS Institute built with React.js and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with soft shadows, rounded corners, and smooth animations
- **Component-Based Architecture**: Modular React components for easy maintenance and scalability
- **Performance Optimized**: Fast loading times with optimized images and clean code structure
- **Accessibility**: Built with accessibility best practices in mind

## 📋 Sections

### 1. Navigation Bar
- Fixed navigation with logo on the left
- Responsive hamburger menu for mobile devices
- Smooth hover effects and transitions
- Call-to-action button for "Free Trial"

### 2. Hero Section
- Compelling headline and subtext
- Two call-to-action buttons (Start Free Trial & Watch Demo)
- Student success statistics
- High-quality hero image with floating badge
- Gradient background for visual appeal

### 3. Features Section
- Four feature cards with icons:
  - **Speaking Practice**: AI-powered speaking simulations
  - **Mock Tests**: Unlimited practice tests with analytics
  - **AI Band Score**: Accurate band score predictions
  - **Personal Guidance**: One-on-one mentorship
- Hover animations and gradient backgrounds
- Grid layout that adapts to different screen sizes

### 4. Testimonials Section
- Three student testimonials with:
  - Student photos and information
  - 5-star ratings
  - Band scores achieved
  - Detailed reviews
- Card-based layout with hover effects

### 5. Footer
- Company information and social media links
- Quick navigation links
- Course listings
- Contact information (phone, email, address)
- Copyright and legal links

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- Yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Start the development server:**
   ```bash
   yarn dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` to view the application

4. **Build for production:**
   ```bash
   yarn build
   ```

## 🎨 Design Choices

### Color Palette
- **Primary Blue**: `#2563eb` - Used for CTAs and accent elements
- **Gray Scale**: Various shades for text hierarchy and backgrounds
- **Gradients**: Blue to indigo gradients for visual appeal

### Typography
- Clean, readable fonts with proper hierarchy
- Bold headings for impact
- Consistent spacing and line heights

### Layout & Spacing
- **Grid System**: CSS Grid and Flexbox for responsive layouts
- **Consistent Spacing**: Tailwind's spacing scale for uniform gaps
- **Container Max-Width**: 7xl (1280px) for optimal readability

### Animations & Interactions
- **Hover Effects**: Subtle scale and color transitions
- **Card Animations**: Lift effect on hover for better interactivity
- **Smooth Transitions**: 300ms duration for all animations

### Responsive Breakpoints
- **Mobile**: `< 768px` - Single column layouts, hamburger menu
- **Tablet**: `768px - 1024px` - Two-column grids where appropriate
- **Desktop**: `> 1024px` - Full multi-column layouts

### Images
- High-quality stock photos from Unsplash
- Optimized dimensions for faster loading
- Proper alt text for accessibility

## 🏗️ Component Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation bar with mobile menu
│   ├── Hero.tsx            # Hero section with CTA
│   ├── Features.tsx        # Features section container
│   ├── FeatureCard.tsx     # Individual feature card component
│   ├── Testimonials.tsx    # Testimonials section container
│   ├── Testimonial.tsx     # Individual testimonial component
│   └── Footer.tsx          # Footer with links and contact info
├── App.tsx                 # Main app component
├── main.tsx               # React entry point
└── index.css              # Tailwind CSS imports
```

## 🔧 Technologies Used

- **React 19**: For building user interface components
- **TypeScript**: For type safety and better development experience
- **Tailwind CSS**: For utility-first styling
- **Lucide React**: For beautiful, consistent icons
- **Vite**: For fast development and building

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a demonstration project. For real-world usage, consider:
- Adding a proper routing system (React Router)
- Implementing a backend API for dynamic content
- Adding form validation and submission functionality
- Integrating analytics and tracking
- Adding more interactive features and animations

## 📄 License

This project is for educational purposes and demonstration only.
