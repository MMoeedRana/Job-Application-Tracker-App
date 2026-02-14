# Job Application Tracker - Backend API

A robust and scalable Node.js/Express REST API for managing job applications. This backend service provides comprehensive CRUD operations, advanced filtering, search functionality, and detailed statistics for job application tracking.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Error Handling](#error-handling)
- [Security](#security)
- [Development](#development)
- [Deployment](#deployment)

## Features

- **Complete CRUD Operations** - Create, Read, Update, and Delete job applications
- **Advanced Filtering** - Filter applications by status (Applied, Interview, Offer, etc.)
- **Search Functionality** - Search by company name, position, or other attributes
- **Pagination** - Efficient data retrieval with configurable page sizes
- **Statistics & Analytics** - Comprehensive dashboard metrics and insights
- **Input Validation** - Express-validator for robust request validation
- **Error Handling** - Centralized error handling middleware with meaningful messages
- **Security** - Helmet for HTTP security headers, CORS for cross-origin requests
- **Logging** - Morgan for HTTP request/response logging
- **Database Connection Pooling** - Optimized MySQL connection management
- **RESTful API Design** - Standards-compliant API endpoints

## Tech Stack

| Technology            | Version    | Purpose                 |
| --------------------- | ---------- | ----------------------- |
| **Node.js**           | Latest LTS | Runtime environment     |
| **Express.js**        | ^4.18.2    | Web framework           |
| **MySQL**             | 5.7+       | Database                |
| **MySQL2/Promise**    | ^3.17.1    | Async database driver   |
| **Express-Validator** | ^7.3.1     | Input validation        |
| **Helmet**            | ^8.1.0     | Security headers        |
| **CORS**              | ^2.8.6     | Cross-origin requests   |
| **Morgan**            | ^1.10.1    | HTTP logging            |
| **Dotenv**            | ^17.3.1    | Environment variables   |
| **Nodemon**           | ^3.1.11    | Development auto-reload |

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (v7 or higher) - Comes with Node.js
- **MySQL** (v5.7 or higher) - [Download](https://www.mysql.com/downloads/)

Verify installation:

```bash
node --version
npm --version
mysql --version
```

## Installation

### 1. Clone or Navigate to the Repository

```bash
cd JAT/backend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages listed in `package.json`.

### 3. Set Up Database

Create a MySQL database named `JAT`:

```sql
-- Create Database
CREATE DATABASE IF NOT EXISTS JAT;
USE JAT;

-- Create Job Application Table
CREATE TABLE IF NOT EXISTS Job_Application (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    job_description TEXT,
    application_date DATE NOT NULL,
    status ENUM('Applied', 'Interview Scheduled', 'Technical Test', 'Offer Received', 'Rejected', 'Withdrawn') DEFAULT 'Applied',
    salary_range VARCHAR(100),
    contact_person VARCHAR(255),
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),
    job_portal VARCHAR(100),
    application_link TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company (company_name),
    INDEX idx_status (status),
    INDEX idx_date (application_date)
);

-- Sample Data Insertion
INSERT INTO Job_Application (
    company_name, 
    position, 
    job_description, 
    application_date, 
    status, 
    salary_range, 
    contact_person, 
    contact_email, 
    job_portal
) VALUES 
('Tech Corp Inc', 'Senior Software Engineer', 'Looking for an experienced software engineer with MERN stack expertise', '2024-01-15', 'Applied', '$120k - $150k', 'John Smith', 'john.smith@techcorp.com', 'LinkedIn'),
('Innovation Labs', 'Full Stack Developer', 'Join our innovative team building cutting-edge web applications', '2024-01-18', 'Interview Scheduled', '$100k - $130k', 'Sarah Johnson', 'sarah.j@innovationlabs.com', 'Indeed'),
('Digital Solutions Ltd', 'Frontend Developer', 'React.js expert needed for modern web applications', '2024-01-20', 'Technical Test', '$90k - $115k', 'Mike Wilson', 'mike.w@digitalsolutions.com', 'StackOverflow'),
('Startup Ventures', 'Backend Developer', 'Node.js and Python developer for growing startup', '2024-01-22', 'Offer Received', '$110k - $140k', 'Emily Brown', 'emily.b@startupventures.com', 'AngelList'),
('Global Systems Inc', 'DevOps Engineer', 'AWS and CI/CD expert needed', '2024-01-25', 'Rejected', '$130k - $160k', 'David Lee', 'david.lee@globalsystems.com', 'Glassdoor');
```

## Configuration

### Environment Variables

Create a `.env` file in the backend root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=JAT
DB_PORT=3306

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**Important:** Never commit `.env` file to version control. Use `.env.example` for template.

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start and automatically restart when you make changes.

### Production Mode

```bash
npm start
```

**Expected Output:**

```
Server is running on port 5000
API available at http://localhost:5000/api
Health check at http://localhost:5000/health
Database connected successfully
```

## API Endpoints

Base URL: `http://localhost:5000/api`

### Application Endpoints

#### Get All Applications

```
GET /applications
Query Parameters:
  - page: int (default: 1)
  - limit: int (default: 10)
  - status: string (optional - filter by status)

Response:
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  }
}
```

#### Get Single Application

```
GET /applications/:id

Response:
{
  "success": true,
  "data": {
    "id": 1,
    "company_name": "Tech Corp",
    "position": "Senior Developer",
    "application_date": "2024-02-10",
    "status": "Applied",
    ...
  }
}
```

#### Create New Application

```
POST /applications
Content-Type: application/json

Request Body:
{
  "company_name": "Tech Corp",
  "position": "Senior Developer",
  "application_date": "2024-02-10",
  "status": "Applied",
  "job_description": "5+ years experience",
  "salary_range": "100k-150k",
  "contact_person": "John Doe",
  "contact_email": "john@techcorp.com",
  "contact_phone": "+1234567890",
  "job_portal": "LinkedIn",
  "application_link": "https://...",
  "notes": "Great opportunity"
}

Response: 201 Created
{
  "success": true,
  "message": "Application created successfully",
  "data": { ... }
}
```

#### Update Application

```
PUT /applications/:id
Content-Type: application/json

Request Body: (same as create, all fields optional except required ones)

Response: 200 OK
{
  "success": true,
  "message": "Application updated successfully",
  "data": { ... }
}
```

#### Delete Application

```
DELETE /applications/:id

Response: 200 OK
{
  "success": true,
  "message": "Application deleted successfully"
}
```

#### Get Statistics

```
GET /applications/statistics

Response:
{
  "success": true,
  "data": {
    "totalApplications": 50,
    "statusBreakdown": [
      { "status": "Applied", "count": 20 },
      { "status": "Interview Scheduled", "count": 10 },
      ...
    ],
    "recentApplications": [...]
  }
}
```

#### Search Applications

```
GET /applications/search?query=keyword

Response:
{
  "success": true,
  "data": [...]
}
```

### Health Check

```
GET /health

Response:
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-02-14T10:30:00.000Z"
}
```

## Database Schema

### Job_Application Table

| Column           | Type         | Constraints                 | Description                 |
| ---------------- | ------------ | --------------------------- | --------------------------- |
| id               | INT          | PRIMARY KEY, AUTO_INCREMENT | Unique identifier           |
| company_name     | VARCHAR(100) | NOT NULL                    | Company name                |
| position         | VARCHAR(100) | NOT NULL                    | Job position                |
| job_description  | TEXT         | NULLABLE                    | Job details                 |
| application_date | DATE         | NOT NULL                    | Application submission date |
| status           | ENUM         | DEFAULT 'Applied'           | Application status          |
| salary_range     | VARCHAR(50)  | NULLABLE                    | Expected salary range       |
| contact_person   | VARCHAR(100) | NULLABLE                    | HR contact name             |
| contact_email    | VARCHAR(100) | NULLABLE                    | HR contact email            |
| contact_phone    | VARCHAR(20)  | NULLABLE                    | HR contact phone            |
| job_portal       | VARCHAR(50)  | NULLABLE                    | Job portal (LinkedIn, etc)  |
| application_link | VARCHAR(500) | NULLABLE                    | Link to job posting         |
| notes            | TEXT         | NULLABLE                    | Additional notes            |
| created_at       | TIMESTAMP    | DEFAULT CURRENT             | Creation timestamp          |
| updated_at       | TIMESTAMP    | AUTO UPDATE                 | Last modification timestamp |

### Indexes

- `idx_status` - Optimizes status filtering
- `idx_application_date` - Optimizes date-based queries
- `idx_company` - Optimizes company name searches

## Project Structure

```
backend/
├── config/
│   └── database.js          # MySQL connection pool setup
├── controllers/
│   └── applicationController.js  # Business logic for applications
├── middleware/
│   └── errorHandler.js      # Centralized error handling
├── models/
│   └── applicationModel.js   # Database queries and operations
├── routes/
│   └── applicationRoutes.js  # API endpoint definitions
├── utils/
│   └── validation.js        # Validation utility functions
├── .env                     # Environment variables (do not commit)
├── .env.example             # Environment template
├── .gitignore               # Git ignore rules
├── server.js                # Main server entry point
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

### File Descriptions

#### `server.js`

- Initializes Express app
- Configures middleware (Helmet, CORS, Morgan)
- Sets up routes and error handling
- Starts the server

#### `config/database.js`

- Creates MySQL connection pool
- Tests database connectivity
- Exports pool for use in models

#### `models/applicationModel.js`

- Class with static methods for database operations
- Handles all SQL queries
- Returns formatted data to controllers

#### `controllers/applicationController.js`

- Processes HTTP requests
- Calls model methods
- Validates requests using express-validator
- Returns appropriate HTTP responses

#### `routes/applicationRoutes.js`

- Defines all API endpoints
- Applies validation middleware
- Maps routes to controller methods

#### `middleware/errorHandler.js`

- Catches all errors from routes
- Formats error responses
- Returns appropriate HTTP status codes

## 🚨 Error Handling

The API uses standard HTTP status codes and consistent error response format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "path": "company_name",
      "msg": "Company name is required"
    }
  ]
}
```

### Common Status Codes

| Code | Meaning      | Example                   |
| ---- | ------------ | ------------------------- |
| 200  | OK           | Successful GET, PUT       |
| 201  | Created      | Successful POST           |
| 400  | Bad Request  | Validation failure        |
| 404  | Not Found    | Application not found     |
| 500  | Server Error | Database connection error |

## Security

### Implemented Security Features

1. **Helmet.js** - Sets secure HTTP headers
   - Prevents XSS attacks
   - Disables MIME type sniffing
   - Sets Content Security Policy

2. **CORS** - Restricts cross-origin requests
   - Only allows `http://localhost:3000` (configurable)
   - Credentials support enabled

3. **Input Validation & Sanitization**
   - Express-validator for data validation
   - XSS prevention via escape()
   - Email normalization

4. **Error Hiding** - Production mode hides stack traces

### Security Best Practices

- Always use HTTPS in production
- Keep dependencies updated: `npm audit`
- Use strong database credentials
- Implement rate limiting (future enhancement)
- Add authentication/authorization (future enhancement)
- Use environment variables for secrets

## Development

### Adding New Endpoints

1. **Create Model Method** in `models/applicationModel.js`
2. **Create Controller Function** in `controllers/applicationController.js`
3. **Add Route** in `routes/applicationRoutes.js`
4. **Add Validation** if needed using express-validator

### Testing Endpoints

Use **Postman** or **cURL**:

```bash
# Get all applications
curl http://localhost:5000/api/applications

# Create new application
curl -X POST http://localhost:5000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "company_name": "Tech Corp",
    "position": "Developer",
    "application_date": "2024-02-10"
  }'

# Get single application
curl http://localhost:5000/api/applications/1

# Update application
curl -X PUT http://localhost:5000/api/applications/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "Interview Scheduled"}'

# Delete application
curl -X DELETE http://localhost:5000/api/applications/1
```

### Debugging

Enable debug logging:

```bash
DEBUG=* npm run dev
```

## Deployment

### Prepare for Production

1. **Update `.env` for production**

   ```env
   NODE_ENV=production
   PORT=5000
   DB_HOST=prod-db-server
   DB_USER=prod_user
   DB_PASSWORD=secure_password
   ```

2. **Install production dependencies**

   ```bash
   npm ci --production
   ```

3. **Security audit**
   ```bash
   npm audit
   npm audit fix
   ```

### Deployment Options

- **Heroku** - Easy cloud deployment
- **AWS EC2** - Full control with Node.js
- **DigitalOcean** - Affordable VPS hosting
- **Railway** - Modern Node.js deployment
- **Render** - Simple deployment platform

### Environment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure production database
- [ ] Set `CORS_ORIGIN` to frontend domain
- [ ] Enable HTTPS/SSL certificate
- [ ] Set up monitoring and logging
- [ ] Configure database backups
- [ ] Set up CI/CD pipeline

## API Documentation

For complete Postman collection and OpenAPI/Swagger documentation, refer to the API Testing Guide (coming soon).

## Contributing

1. Follow the existing code structure
2. Write meaningful commit messages
3. Test all changes locally
4. Update API documentation
5. Ensure code validation passes

## Support & Troubleshooting

### Common Issues

**Issue:** Server won't start

```bash
# Check if port 5000 is already in use
netstat -ano | findstr :5000  # Windows
# Kill process if needed
taskkill /PID <PID> /F  # Windows
```

**Issue:** Database connection failed

```bash
# Check MySQL is running
mysql -u root -p
# Verify .env credentials
# Ensure database exists
```

**Issue:** Validation errors

- Check request Content-Type header
- Ensure all required fields are present
- Validate data types (dates must be YYYY-MM-DD)

## License

MIT License - Feel free to use this project for learning and development.

## Author

Developed as a comprehensive job application management system.

---
