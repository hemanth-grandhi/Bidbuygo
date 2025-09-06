# TrackX - Modern HTML/CSS Website

A beautiful, modern, and responsive website built using only HTML5 and CSS3. Perfect for learning web development fundamentals with advanced styling techniques.

## 🌟 Features

- **Modern Design**: Clean, professional UI with beautiful gradients and shadows
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in, slide-up, and hover effects for professional feel
- **Semantic HTML5**: Clean, well-structured markup for accessibility and SEO
- **CSS Grid & Flexbox**: Modern layout techniques for flexible designs
- **Google Fonts**: Beautiful Poppins font family for modern typography
- **Font Awesome Icons**: Professional icons throughout the interface
- **CSS Custom Properties**: Easy theming and maintenance with CSS variables
- **Accessibility**: Focus states, reduced motion support, and semantic structure
- **Print Styles**: Optimized for printing
- **Dark Mode Ready**: CSS prepared for dark mode implementation

## 📁 Project Structure

```
/workspace/
├── index.html          # Main HTML file with semantic structure
├── styles.css          # Complete CSS with all styling and animations
└── README.md          # This documentation file
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Or serve locally** using Python:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`

## 🎨 Design Highlights

### Color Scheme
- **Primary**: Purple gradient (#6366f1 to #4f46e5)
- **Secondary**: Amber/Orange (#f59e0b)
- **Neutral**: Gray scale for text and backgrounds
- **Status**: Success, warning, error, and info colors

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: Light (300) to Bold (700)
- **Scale**: Responsive font sizes from 0.75rem to 3.75rem

### Layout
- **Container**: Max-width 1200px with responsive padding
- **Grid**: CSS Grid for results section (auto-fit, minmax)
- **Flexbox**: Navigation, hero content, and form layouts
- **Spacing**: Consistent spacing scale using CSS variables

## 📱 Responsive Breakpoints

- **Large Tablets**: 1024px and below
- **Tablets**: 768px and below
- **Mobile**: 480px and below

## ✨ CSS Features Used

### Modern CSS Techniques
- CSS Custom Properties (Variables)
- CSS Grid and Flexbox
- Backdrop Filter for glassmorphism effects
- CSS Gradients (linear and radial)
- CSS Transforms and Transitions
- CSS Animations and Keyframes
- CSS Pseudo-elements and Pseudo-classes

### Advanced Styling
- Box shadows with multiple layers
- Border radius for rounded corners
- Smooth transitions on all interactive elements
- Hover effects with transform and color changes
- Focus states for accessibility
- Animation delays for staggered effects

## 🎯 Sections Overview

### 1. Header & Navigation
- Fixed header with backdrop blur
- Animated logo with rotation effect
- Smooth hover effects on navigation links
- Mobile-ready toggle button (styling only)

### 2. Hero Section
- Gradient background with texture overlay
- Animated text with highlighted words
- Call-to-action button with hover effects
- Floating card elements with staggered animations

### 3. Search Form
- Clean, card-style form design
- Interactive input fields with focus states
- Animated swap button with rotation
- Gradient submit button with hover effects

### 4. Results Grid
- Responsive CSS Grid layout
- Card-based design with hover animations
- Staggered slide-in animations
- Badge system for categorization
- Interactive buttons and details

### 5. Footer
- Multi-column responsive layout
- Social media links with hover effects
- Newsletter signup form
- Contact information with icons
- Bottom section with links

## 🎨 Learning Points

This project demonstrates:

1. **Semantic HTML5**: Proper use of `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`
2. **CSS Organization**: Well-structured CSS with clear sections and comments
3. **Responsive Design**: Mobile-first approach with media queries
4. **Modern CSS**: Custom properties, Grid, Flexbox, and advanced selectors
5. **Animations**: Keyframe animations and smooth transitions
6. **Accessibility**: Focus states, semantic markup, and reduced motion support
7. **Performance**: Optimized CSS with efficient selectors and animations

## 🔧 Customization

### Colors
Edit the CSS custom properties in `:root` to change the color scheme:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #f59e0b;
  /* ... other colors */
}
```

### Typography
Change fonts by updating the Google Fonts import and font-family variable:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  --font-family: 'Inter', sans-serif;
}
```

### Spacing
Adjust spacing throughout the site by modifying spacing variables:

```css
:root {
  --spacing-4: 1rem;
  --spacing-8: 2rem;
  /* ... other spacing values */
}
```

## 📚 Educational Value

Perfect for students learning:
- HTML5 semantic elements
- CSS3 advanced features
- Responsive web design
- CSS animations and transitions
- Modern layout techniques
- Web accessibility basics
- CSS organization and best practices

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ using only HTML5 and CSS3**