# Hafeefa's Portfolio Website

A modern, responsive portfolio website for a UI/UX Designer built with HTML, CSS, and JavaScript.

## Features

- 🎨 **Beautiful Design**: Modern gradient-based design with pink/purple theme
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- 🌙 **Dark/Light Theme**: Toggle between light and dark modes with smooth transitions
- ✨ **Smooth Animations**: Engaging animations and transitions throughout
- 🚀 **Performance Optimized**: Fast loading and smooth scrolling
- ♿ **Accessible**: Built with accessibility best practices
- 📧 **Contact Integration**: Easy contact information display

## Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript ES6+**: Interactive features and animations
- **Font Awesome**: Icons throughout the interface
- **Google Fonts (Inter)**: Modern typography

## Getting Started

### Prerequisites

- A modern web browser
- Basic text editor (VS Code, Sublime Text, etc.)
- Local web server (optional but recommended)

### Installation

1. **Clone or download** the project files
2. **Navigate** to the project directory
3. **Open** `index.html` in your web browser

### Running with Local Server

For the best experience, run with a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
├── README.md          # Project documentation
└── assets/            # Images and other assets (if any)
```

## Customization

### Colors and Theme

The color scheme is defined using CSS custom properties in `styles.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #e879f9 0%, #c084fc 100%);
    --primary-pink: #e879f9;
    --primary-purple: #c084fc;
    /* ... other color variables */
}
```

### Content Updates

1. **Personal Information**: Update name, title, and description in `index.html`
2. **Contact Details**: Modify email and location in the contact info section
3. **Social Links**: Update social media URLs in the social links section
4. **Resume**: Add your actual resume file and update the download link

### Adding New Sections

To add new sections (like Projects, Skills, etc.):

1. Add HTML structure in `index.html`
2. Add corresponding styles in `styles.css`
3. Update navigation links if needed
4. Add any interactive functionality in `script.js`

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Performance Features

- **Optimized Images**: Lazy loading and responsive images
- **Minimal JavaScript**: Lightweight and efficient code
- **CSS Optimization**: Using CSS custom properties and modern features
- **Smooth Scrolling**: Hardware-accelerated animations

## Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Screen Reader Support**: Proper ARIA labels and descriptions
- **Keyboard Navigation**: Full keyboard accessibility

## Future Enhancements

- [ ] Add project showcase section
- [ ] Implement contact form functionality
- [ ] Add blog/articles section
- [ ] Progressive Web App (PWA) features
- [ ] Content Management System integration
- [ ] Advanced animations with Framer Motion or similar

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

**Hafeefa**  
UI/UX Designer  
📧 hafeefa.designer@gmail.com  
📍 Bangalore, India

---

Built with ❤️ by Hafeefa