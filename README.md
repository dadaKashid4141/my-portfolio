# Dada Kashid – Personal Portfolio

A modern, responsive personal portfolio built using React, TypeScript, Vite, and Firebase. The portfolio showcases my professional experience, technical skills, education, and projects.

## Tech Stack

- React
- TypeScript
- Vite
- Bootstrap
- CSS
- Motion (animations)
- Lucide React (icons)
- Firebase Firestore (dynamic content)
- Firebase Hosting (deployment)

## Features

- Responsive portfolio UI
- Dynamic profile information
- Dynamic skills and technologies
- Professional experience from Firestore
- Projects and project details from Firestore
- Education details from Firestore
- Contact form with Firestore integration
- Animated UI interactions
- Firebase Hosting deployment

## Project Structure

```text
src/
├── components/
├── hooks/
├── services/
│   ├── firebase.ts
│   ├── projectService.ts
│   ├── experienceService.ts
│   └── contactService.ts
├── App.tsx
└── main.tsx
```

## Local Development

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase environment variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Use your Firebase project's web app configuration.

**Important:** Never commit your `.env` file or expose private credentials. The `.env` file should remain in `.gitignore`.

### 4. Start the development server

```bash
npm run dev
```

## Firestore Content Management

Portfolio content is managed through Firebase Firestore. You can update projects and experience details directly from Firebase Console without modifying React components.

Open:

[Firebase Console](https://console.firebase.google.com/)

Select the portfolio project → Firestore Database.

### 1. Manage Projects

Collection: `projects`

Each project is stored as a separate document.

| Field | Description |
|---|---|
| `name` | Project name |
| `category` | Project category |
| `description` | Project overview |
| `highlights` | Array of key project features |
| `technologies` | Array of technologies used |
| `order` | Display order (1, 2, 3...) |
| `featured` | Whether the project is featured |
| `isActive` | Whether the project is visible |
| `userUrl` | User portal URL (optional) |
| `adminUrl` | Admin portal URL (optional) |
| `driverUrl` | Driver portal URL (optional) |

**To add a new project:**

1. Open Firestore Database.
2. Open the `projects` collection.
3. Click **Add document**.
4. Enter a unique document ID.
5. Add the required fields using the correct data types.
6. Set `isActive` to `true`.
7. Set the appropriate `order` value.
8. Save the document.

**To update or hide a project:**

- Edit the existing document to update its information.
- Set `isActive` to `false` to hide it from the portfolio.
- Change `order` to change its display position.

### 2. Manage Professional Experience

Collection: `experiences`

Each professional experience is stored as a separate document.

| Field | Description |
|---|---|
| `company` | Company name |
| `role` | Job title |
| `period` | Employment period |
| `description` | Experience overview |
| `highlights` | Array of responsibilities and achievements |
| `technologies` | Array of technologies used |
| `order` | Display order |
| `isActive` | Whether the experience is visible |

**To add a new experience:**

1. Open Firestore Database.
2. Open the `experiences` collection.
3. Click **Add document**.
4. Enter a unique document ID.
5. Add all required fields using the correct data types.
6. Set `isActive` to `true`.
7. Set the appropriate `order` value.
8. Save the document.

**To update or hide an experience:**

- Edit the existing document to update its information.
- Set `isActive` to `false` to hide it.
- Change `order` to rearrange the experience cards.

### Important Firestore Notes

- Use the exact field names expected by the application.
- Maintain the correct data types. For example, `highlights` and `technologies` must be arrays of strings.
- Use unique document IDs.
- Set `isActive: true` to display a record.
- Set `isActive: false` to hide a record.
- Records are displayed according to their `order` field.
- Do not change Firestore security rules just to update portfolio content.
- Never store Firebase private credentials or sensitive information in public collections.

## Firebase Hosting Deployment

Build the production application:

```bash
npm run build
```

Deploy the generated production build using Firebase Hosting:

```bash
firebase deploy --only hosting
```

Make sure Firebase CLI is installed and you are logged in before deployment.

## Contact

- **Email:** dadakashid01@gmail.com
- **LinkedIn:** [Dada Kashid](https://www.linkedin.com/in/dadasaheb-kashid-b182ba263)
- **GitHub:** [dadaKashid4141](https://github.com/dadaKashid4141)
- **WhatsApp:** [+91 83086 22215](https://wa.me/918308622215)

---



----FOr anything changes---- 
make changes-> push code -> npm run build ---> firebase deploy --only hosting

Built with React, TypeScript, and Firebase.
