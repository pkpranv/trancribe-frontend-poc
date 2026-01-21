# Video Analysis Frontend

React-based frontend for the Video Quality Analysis POC.

## Features

- HTTP Basic Authentication
- Video analysis job submission
- Real-time job status monitoring
- Detailed results visualization
- Responsive design

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm start
```

The app will open at http://localhost:3000

**Important**: Make sure the backend is running on http://localhost:8000 before starting the frontend.

## Default Credentials

```
Username: admin
Password: admin123
```

## Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── Login.js        # Authentication component
│   │   ├── JobForm.js      # Job submission form
│   │   ├── JobList.js      # List of all jobs
│   │   └── JobDetail.js    # Detailed job view with results
│   ├── services/
│   │   └── api.js          # API client and auth management
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json
└── README.md
```

## Key Components

### Login (Login.js)
- Basic authentication form
- Credential validation
- Auto-filled with default credentials

### JobForm (JobForm.js)
- Video URL input
- Dynamic topic management
- Form validation
- Job creation

### JobList (JobList.js)
- Displays all user's jobs
- Status badges
- Click to view details
- Auto-refresh capability

### JobDetail (JobDetail.js)
- Full job information
- Transcript display
- Analysis results visualization
- Auto-refresh for pending/processing jobs
- Topic coverage breakdown

### API Service (api.js)
- Axios-based HTTP client
- Basic Auth header management
- Credential persistence (localStorage)
- Auto-logout on 401

## Available Scripts

### `npm start`
Runs the app in development mode at http://localhost:3000

### `npm build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## Environment Variables

Create a `.env` file in the frontend directory (optional):

```
REACT_APP_API_URL=http://localhost:8000
```

If not set, defaults to http://localhost:8000

## Backend Proxy

The `package.json` includes a proxy configuration:

```json
"proxy": "http://localhost:8000"
```

This allows the frontend to make API calls without CORS issues during development.

## Authentication Flow

1. User enters credentials
2. Frontend tests credentials against `/jobs` endpoint
3. If valid, credentials are stored in memory and localStorage
4. All subsequent API calls include Basic Auth header
5. On 401 response, user is automatically logged out

## Job Status Flow

```
pending → processing → completed
                    ↓
                  failed
```

- **pending**: Job queued, not started
- **processing**: Currently transcribing/analyzing
- **completed**: Successfully finished with results
- **failed**: Error occurred during processing

## Styling

The app uses custom CSS with:
- Gradient backgrounds
- Responsive design
- Status-based color coding
- Smooth transitions and animations
- Mobile-first approach

## POC Limitations

⚠️ This is a **proof of concept** - not production ready:

- Credentials stored in localStorage (not secure)
- No token expiration
- No refresh tokens
- Basic error handling
- No input sanitization beyond basic validation
- No loading skeletons
- No pagination
- No search/filter functionality

## Production Improvements

For a production deployment, consider:

1. **Security**
   - Implement JWT tokens
   - Use secure cookies
   - Add CSRF protection
   - Sanitize all inputs

2. **UX Enhancements**
   - Add loading skeletons
   - Implement pagination
   - Add search and filtering
   - Show upload progress
   - Add notifications/toasts

3. **Performance**
   - Implement React Query for caching
   - Add virtual scrolling for large lists
   - Lazy load components
   - Optimize bundle size

4. **Features**
   - File upload support (not just URLs)
   - Batch job creation
   - Job comparison view
   - Export results to PDF/CSV
   - Webhook configuration

5. **Testing**
   - Unit tests for components
   - Integration tests
   - E2E tests with Cypress/Playwright

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend Connection Issues

If you see "Failed to connect to server":

1. Verify backend is running: http://localhost:8000
2. Check backend logs for errors
3. Ensure no firewall blocking port 8000

### Login Fails

1. Verify default credentials: admin / admin123
2. Check backend database has been seeded
3. Check browser console for errors

### Jobs Not Updating

1. Check network tab in browser dev tools
2. Verify backend is processing jobs
3. Try manual refresh button

## Development Tips

1. **Hot Reload**: Changes to code will auto-reload the page
2. **React DevTools**: Install browser extension for debugging
3. **Network Tab**: Use browser dev tools to inspect API calls
4. **Console Logs**: Check console for any errors or warnings

## Contributing

This is a POC project. For improvements:

1. Test your changes thoroughly
2. Ensure responsive design works
3. Follow existing code style
4. Update this README if adding features
