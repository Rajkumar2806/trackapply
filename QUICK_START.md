# Quick Start Guide

## Installation & Running

1. **Navigate to the project directory:**
   ```bash
   cd trackapply
   ```

2. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Go to [http://localhost:3000](http://localhost:3000)

## First Steps

1. **Sign Up**: Create a new account
2. **Upload Resumes**: Go to "Resumes" page and upload your resume files (PDF or DOCX)
3. **Add Application**: Click "Add Application" and fill in:
   - Company name
   - Role/Position
   - Source (LinkedIn, Indeed, etc.)
   - Job URL (optional)
   - Job description (paste the full text)
   - Select which resume you used
4. **Track Follow-ups**: The system automatically schedules follow-ups (default: 7 days)

## Key Workflows

### Adding a New Application
1. Click "Add Application" from Dashboard or Applications page
2. Fill in company, role, and other details
3. Paste the job description (this creates an immutable snapshot)
4. Select the resume you used (this locks that version)
5. Click "Create Application"

### Managing Follow-ups
1. Dashboard shows pending follow-ups
2. Go to application detail page
3. Click "Mark Complete" when you've followed up
4. System tracks completion timestamp

### Updating Application Status
1. Go to application detail page
2. Change status dropdown (Applied → Phone Screen → Interview, etc.)
3. Add notes (interview feedback, etc.)
4. Click "Update"
5. Status history is automatically logged

## Data Storage

- **Database**: `data/trackapply.db` (SQLite)
- **User Files**: `data/users/{user_id}/`
  - Resumes: `data/users/{user_id}/resumes/`
  - Locked resumes: `data/users/{user_id}/applications/{app_id}/resume_locked.pdf`

## Troubleshooting

**Can't start the server?**
- Make sure Node.js 18+ is installed: `node --version`
- Delete `node_modules` and run `npm install` again

**Database errors?**
- Ensure `data/` directory is writable
- Check disk space

**File upload fails?**
- Max file size: 10MB
- Only PDF and DOCX files allowed
- Check file isn't corrupted

**Authentication issues?**
- Clear browser cookies
- Sign out and sign back in

## Production Deployment

For production deployment:

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Start production server:**
   ```bash
   npm start
   ```

3. **Environment considerations:**
   - Set `NODE_ENV=production`
   - Use secure session cookies
   - Consider migrating to PostgreSQL for scalability
   - Use cloud storage (S3) for file storage
   - Set up proper backup strategy

## Next Steps

- Read the full README.md for detailed documentation
- Review `Job_Application_Tracker_Product_Design.md` for product vision
- Customize the UI/UX as needed
- Add browser extension (future enhancement)
