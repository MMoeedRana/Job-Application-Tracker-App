# Job Application Tracker - Frontend

A modern, responsive React application for tracking and managing job applications. Built with Vite, React Router, and comprehensive UI components for an optimal user experience.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Key Components](#key-components)
- [Pages Overview](#pages-overview)
- [Styling](#styling)
- [API Integration](#api-integration)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Troubleshooting](#troubleshooting)

## Features

- **Interactive Dashboard** - Real-time statistics and application status overview
- **Create Applications** - Easy form to add new job applications with validation
- **Edit Applications** - Update existing applications with pre-filled forms
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Advanced Search** - Search applications by company name or position
- **Filter by Status** - Filter applications by current status
- **Pagination** - Efficient data handling with 10 items per page
- **Delete Records** - Remove unwanted applications
- **Toast Notifications** - Real-time feedback for user actions
- **Fast Performance** - Built with Vite for lightning-fast development and builds
- **Modern UI/UX** - Clean interface with smooth transitions
- **Statistics Dashboard** - Success rates, interview counts, and more

## Tech Stack

| Technology           | Version | Purpose                   |
| -------------------- | ------- | ------------------------- |
| **React**            | ^19.2.0 | UI framework              |
| **Vite**             | ^7.3.1  | Build tool and dev server |
| **React Router DOM** | ^7.13.0 | Client-side routing       |
| **Axios**            | ^1.13.5 | HTTP client               |
| **React Hot Toast**  | ^2.6.0  | Notifications             |
| **React Icons**      | ^5.5.0  | Icon library              |
| **Headless UI**      | ^2.2.9  | Unstyled components       |
| **Heroicons**        | ^2.2.0  | Icon collection           |
| **date-fns**         | ^4.1.0  | Date formatting           |
| **React Select**     | ^5.10.2 | Advanced select input     |
| **ESLint**           | ^9.39.1 | Code quality              |

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (v7 or higher) - Comes with Node.js
- **Backend Server** - Running on `http://localhost:5000`

Verify installation:

```bash
node --version
npm --version
```

## Installation

### 1. Navigate to Frontend Directory

```bash
cd JAT/frontend
```

### 2. Install Dependencies

```bash
npm install
```

This installs all required packages from `package.json`.

### 3. Configure Environment Variables

Create a `.env.local` file in the frontend root:

```env
VITE_API_URL=http://localhost:5000/api
```

For production:

```env
VITE_API_URL=https://your-api-domain.com/api
```

## Running the Application

### Development Mode

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at:

- **Local:** `http://localhost:5173`
- **Network:** `http://your-ip:5173`

### Production Build

Create an optimized production build:

```bash
npm run build
```

Output files will be in the `dist/` directory.

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

### Code Quality Check

Run ESLint to check code quality:

```bash
npm run lint
```

## Project Structure

```
frontend/
├── public/                      # Static assets (favicons, etc)
├── src/
│   ├── assets/                 # Images, fonts, static files
│   ├── components/             # Reusable React components
│   │   ├── ApplicationCard.jsx     # Card component for applications
│   │   ├── ApplicationForm.jsx     # Form for add/edit
│   │   ├── ApplicationList.jsx     # List view of applications
│   │   ├── LoadingSpinner.jsx      # Loading indicator
│   │   ├── Navbar.jsx              # Navigation bar
│   │   └── StatusBadge.jsx         # Status display badge
│   ├── pages/                  # Page components
│   │   ├── AddApplicationPage.jsx  # Add application page
│   │   ├── EditApplicationPage.jsx # Edit application page
│   │   └── HomePage.jsx            # Dashboard home page
│   ├── services/               # API communication
│   │   └── api.js              # Axios instance and API calls
│   ├── App.jsx                 # Main app component with routing
│   ├── App.css                 # Global styles
│   ├── main.jsx                # Entry point
├── .env.local                  # Environment variables (do not commit)
├── .gitignore                  # Git ignore rules
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## Key Components

### Navbar

- Navigation menu with links to all pages
- Responsive mobile menu
- Application logo and branding

### ApplicationForm

- Comprehensive form for creating/editing applications
- Real-time validation (email, URL, required fields)
- Status dropdown with predefined options
- Error handling with helpful messages
- Pre-populated data for edit mode

### ApplicationCard

- Displays individual application information
- Quick action buttons (Edit, Delete)
- Status badge with color coding
- Company name and position display
- Application date formatting

### ApplicationList

- Paginated list view of all applications
- Search functionality (company/position)
- Status filtering
- Delete with confirmation
- Loading states

### LoadingSpinner

- Centered loading indicator
- Used during data fetching
- Smooth animation

### StatusBadge

- Color-coded status indicator
- Applied: Blue
- Interview Scheduled: Amber/Orange
- Technical Test: Purple
- Offer Received: Green
- Rejected: Red
- Withdrawn: Gray

## Pages Overview

### HomePage (/)

**Dashboard with overview metrics**

- Total applications count
- Active applications count
- Interviews scheduled count
- Success rate percentage
- Status breakdown with progress bars
- Recent applications list
- Quick link to add new application

### ApplicationList (/applications)

**Complete applications management**

- All applications in paginated list
- Search by company or position
- Filter by application status
- Edit/Delete actions
- Pagination controls
- Loading and error states

### AddApplicationPage (/add)

**Create new application**

- Pre-filled with default values
- Current date as application date
- Form validation in real-time
- Success notification on creation
- Redirect to list after successful creation

### EditApplicationPage (/edit/:id)

**Update existing application**

- Pre-populated form with current data
- Same validation as create
- Success notification on update
- Redirect to list after successful update
- Loading spinner while fetching data

## Styling

The application uses a combination of:

- **CSS Custom Properties (Variables)** - Consistent theming
- **CSS Modules** (via App.css) - Component styling
- **Inline Styles** - Dynamic styling where needed
- **Responsive Design** - Mobile-first approach
- **Visual Hierarchy** - Clear typography and spacing

### Color Scheme

- Primary: Deep Purple/Blue (#667eea, #764ba2)
- Success: Green (#10b981)
- Warning: Amber (#f59e0b)
- Error: Red (#ef4444)
- Info: Blue (#3b82f6)
- Neutral: Gray (#e5e7eb)

### Key CSS Classes

- `.btn` - Button base styles
- `.btn-primary` - Primary action button
- `.card` - Card container
- `.fade-in` - Fade-in animation
- `.stats-grid` - Statistics grid layout
- `.stat-card` - Individual stat card

## API Integration

### Service Layer (api.js)

Axios instance with interceptors for:

- **Request Logging** - Console logs for debugging
- **Response Handling** - Automatic error formatting
- **Error Interception** - Toast notifications for errors
- **Auto Error Display** - User-friendly error messages

### API Configuration

```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
```

### Available API Methods

```javascript
// Applications
getApplications(page, limit, status)    - Get paginated applications
getApplicationById(id)                   - Get single application
createApplication(data)                  - Create new application
updateApplication(id, data)              - Update application
deleteApplication(id)                    - Delete application

// Statistics & Search
getStatistics()                          - Get dashboard statistics
searchApplications(query)                - Search applications
```

## Development

### Adding a New Component

1. Create component file in `src/components/`
2. Import necessary dependencies
3. Export component as default
4. Use in pages or other components

Example:

```jsx
// src/components/MyComponent.jsx
import React from "react";

const MyComponent = ({ prop1, prop2 }) => {
  return (
    <div>
      {prop1} - {prop2}
    </div>
  );
};

export default MyComponent;
```

### Adding a New Page

1. Create page file in `src/pages/`
2. Create corresponding route in `App.jsx`
3. Update navigation in `Navbar.jsx`

### Browser DevTools

- **React Developer Tools** - Inspect component state
- **Redux DevTools** - Debug state management (if added)
- **Network Tab** - Monitor API calls
- **Console** - View logs and errors

## Building for Production

### Create Optimized Build

```bash
npm run build
```

### Build Output

- Location: `dist/` directory
- Optimized, minified files
- Source maps (optional)
- Ready for deployment

### Deployment Platforms

- **Vercel** - Recommended for React/Vite projects
- **Netlify** - Simple drag-and-drop deployment
- **GitHub Pages** - Free static hosting
- **AWS S3 + CloudFront** - Scalable CDN
- **DigitalOcean App Platform** - Affordable hosting

### Deployment Checklist

- [ ] Update `VITE_API_URL` for production backend
- [ ] Run `npm run lint` - Check code quality
- [ ] Test build locally with `npm run preview`
- [ ] Update favicon and meta tags
- [ ] Configure CORS on backend
- [ ] Set up environment variables on platform
- [ ] Enable HTTPS
- [ ] Set up monitoring and error tracking

## Troubleshooting

### Issue: Blank Page or Errors After Build

**Solution:**

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: API Connection Errors

**Check:**

1. Backend server is running on `http://localhost:5000`
2. `VITE_API_URL` is configured correctly
3. CORS is enabled in backend
4. Network tab in DevTools shows request details

**Fix:**

```bash
# Check backend status
curl http://localhost:5000/health
```

### Issue: Hot Module Replacement (HMR) Not Working

**Solution:**

```bash
# Restart dev server
npm run dev
```

### Issue: Port Already in Use

**Windows:**

```bash
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Mac/Linux:**

```bash
lsof -i :5173
kill -9 <PID>
```

## Performance Optimization

- **Code Splitting** - Lazy load routes with React Router
- **Image Optimization** - Compress and optimize images
- **Bundle Analysis** - Use `vite-plugin-visualizer`
- **Caching** - Browser caching headers
- **Minification** - Automatic via Vite build

## Security

- **XSS Protection** - React's built-in escaping
- **CSRF Prevention** - Backend validation
- **HTTPS** - Use in production
- **Secrets Management** - Keep API keys in `.env`
- **Dependency Updates** - Regular security patches

```bash
# Check for vulnerabilities
npm audit
npm audit fix
```

## ESLint Configuration

Current rules focus on:

- React best practices
- React Hooks rules
- Code quality
- Performance warnings

### Fix Linting Issues

```bash
npm run lint -- --fix
```

## Contributing

1. Follow existing code style
2. Run ESLint before committing
3. Test all features locally
4. Write meaningful commit messages
5. Keep components reusable and modular

## Future Enhancements

- [ ] Add dark mode theme
- [ ] Implement user authentication
- [ ] Add data export (CSV, PDF)
- [ ] Interview scheduling calendar
- [ ] Email reminders
- [ ] Mobile app (React Native)
- [ ] Advanced analytics graphs
- [ ] Bulk operations
- [ ] Application templates
- [ ] Multi-language support

## License

MIT License - Feel free to use this project for learning and development.

## Author

Developed as a comprehensive frontend for the Job Application Tracker system.

---

