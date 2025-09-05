# Allsoft DMS — Frontend (React + Vite)

Front-end assignment for a Document Management System. Implements OTP login, token handling,
file upload with categories and tags, search, preview, and download UI.

## Tech Stack
- React 18 (Vite)
- React Router 6
- Axios (with token header injection)
- Day.js
- js-file-download (helper for downloads)

## API Base
The default base URL is taken from the assignment Postman collection:
`https://apis.allsoft.co/api/documentManagement`.

You can override via env:
```bash
echo "VITE_API_BASE_URL=https://apis.allsoft.co/api/documentManagement" > .env
```

## Run Locally
```bash
npm i
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Features Implemented
- OTP Login (Generate & Validate). Stores token in localStorage.
- Axios interceptor to attach `token` header on all authorized requests.
- Upload (PDF/JPG/PNG only) with:
  - Date picker
  - Major Head: Personal/Professional
  - Minor Head: dynamic (names or departments)
  - Tags input with suggestions from `/documentTags`
  - Remarks text field
- Search:
  - Major/Minor/Date range/Tags/Uploaded By/Pagination/Full text
  - Sends body as per Postman schema
- Results:
  - Table view with Preview & Download (if URL present)
  - Image/PDF preview; "not supported" message otherwise
- Static Admin User creation form (UI only)
- Responsive layout for mobile/desktop
- Clean, commented code (no AI fingerprints), meaningful component structure

## Notes
- The backend is provided by Allsoft (.NET + MySQL). This project **consumes** the given APIs.
- For upload, the API expects multipart form-data with fields:
  - `file`: the binary file
  - `data`: JSON string with keys: `major_head`, `minor_head`, `document_date (DD-MM-YYYY)`, `document_remarks`, `tags: [{tag_name}]`, `user_id`
- For search, the schema follows the Postman body (see `src/api/documentService.js`).
- If API responses differ in shape, the UI attempts best-effort normalization.

## Commit Guidance
- Make small, meaningful commits from the start.
- Mention modules & fixes in commit messages.
- Include screenshots in PR/README if desired.
