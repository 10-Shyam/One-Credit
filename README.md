# Shyam L K - Professional Portfolio

A modern, responsive portfolio website built with React.js, featuring a component-based architecture and professional design.

## 🎯 Features

- **Modern Design**: Gradient UI with smooth animations and transitions
- **Responsive Layout**: Mobile-first design that works on all devices
- **Component-Based**: Modular React components for easy customization
- **Professional Sections**:
  - Hero section with call-to-action
  - Technical skills with proficiency bars
  - Featured projects showcase
  - Education & timeline
  - Contact form
  - Sticky navigation header

## 🛠️ Tech Stack

- **React 18** - Component framework
- **Vite 4** - Fast build tool & dev server
- **CSS3** - Advanced styling with animations
- **JavaScript ES6+** - Modern JavaScript

## 📦 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── styles/             # Component-scoped CSS
│   ├── index.css       # Global styles
│   ├── Header.css
│   ├── Hero.css
│   ├── Skills.css
│   ├── Projects.css
│   ├── Education.css
│   ├── Contact.css
│   └── Footer.css
├── main.jsx            # React entry point
└── App.jsx             # Root component
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Clone or navigate to project directory
cd c:\Users\user\Documents\oc

# Install dependencies
npm install

# Start development server
npm run dev
```

The portfolio will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Customization

### Update Your Information
Edit the component files with your own:
- Name and bio in `Hero.jsx`
- Skills in `Skills.jsx`
- Projects in `Projects.jsx`
- Education in `Education.jsx`
- Contact info in `Contact.jsx`

### Modify Colors
Edit CSS variables in `src/styles/index.css`:
```css
:root {
  --primary: #00d8ff;      /* Cyan accent */
  --secondary: #7c3aed;    /* Purple accent */
  /* ... other colors ... */
}
```

### Change Fonts
Update the Google Fonts import in `src/styles/index.css`

## 📱 Current Setup

- **Skills**: Python, Java, HTML
- **Projects**: Web Scraper, Student Management System, Portfolio Website, Python Automation
- **Status**: BE-AIML student pursuing AI/ML engineering

## 📞 Contact

Replace placeholder emails and links in components with your actual:
- Email
- GitHub profile
- LinkedIn profile
- Twitter/Social media

## 📄 License

This portfolio is personal and customizable. Feel free to modify as needed.

## 🚀 Deployment Options

- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Configure git repo and GitHub Actions
- **Self-hosting**: Deploy `dist/` folder

## 💡 Tips

1. Add real project links and descriptions
2. Include project screenshots
3. Update social media links
4. Add actual contact form backend
5. Customize animations per your preference

---

**Built with React + Vite**
