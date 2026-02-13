# HTML5 Startup Template

A production-ready HTML5 Startup Template built with Gulp v4+, TailwindCSS, PostCSS, and Vanilla JavaScript.

## Features

- **Gulp v4+**: Automated workflow for development and production.
- **TailwindCSS**: Utility-first CSS framework for rapid UI development.
- **PostCSS**: Autoprefixer and CSS minification.
- **HTML Partials**: Reusable header and footer using `gulp-file-include`.
- **Vanilla JS**: Lightweight interactivity without frameworks.
- **BrowserSync**: Live reloading during development.
- **Production Optimized**: Minified HTML, CSS, JS, and images.

## Project Structure

```
project-root/
│── src/
│   │── html/
│   │   │── index.html
│   │   │── partials/
│   │   │   │── header.html
│   │   │   │── footer.html
│   │── assets/
│   │   │── css/
│   │   │   │── main.css
│   │   │── js/
│   │   │   │── main.js
│   │   │── images/
│── dist/           (Generated on build)
│── gulpfile.js
│── package.json
│── tailwind.config.js
│── postcss.config.js
```

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)

### Installation

1.  Navigate to the project directory:
    ```bash
    cd d:/development/gulp-startup-template
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Development

To start the development server with live reload:

```bash
npm run dev
```

This will:
- Compile Tailwind CSS
- specific HTML partials
- Start BrowserSync at `http://localhost:3000`
- Watch for changes in `src/`

### Production Build

To build the project for production:

```bash
npm run build
```

The compiled and optimized files will be in the `dist/` folder.

## Customization

- **Tailwind**: Edit `tailwind.config.js` to customize colors, fonts, and theme.
- **CSS**: Add custom CSS to `src/assets/css/main.css`.
- **HTML**: Edit files in `src/html/`. Use `@@include('partials/filename.html')` to include partials.
