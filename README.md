# Cloud Notes

Cloud Notes is a production-ready, serverless notes app built with **React + Vite** and Google Cloud-native services via Firebase.

Users can:
- Sign up and log in with email/password (Firebase Authentication)
- Create, read, update, and delete private notes (Cloud Firestore)
- Stay logged in across refreshes
- Deploy quickly using Firebase Hosting

## Tech Stack

- Frontend: React + Vite
- Auth: Firebase Authentication (email/password)
- Database: Cloud Firestore
- Hosting: Firebase Hosting

## Project Structure

```txt
.
├── firebase.json
├── firestore.indexes.json
├── firestore.rules
├── .env.example
├── src/
│   ├── components/
│   │   ├── AuthForm.jsx
│   │   ├── NoteEditor.jsx
│   │   ├── NotesList.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── AuthPage.jsx
│   │   └── DashboardPage.jsx
│   ├── App.jsx
│   ├── firebase.js
│   ├── main.jsx
│   └── styles.css
└── package.json
```

## Prerequisites

1. Node.js 18+ and npm
2. A Firebase project (under Google Cloud)
3. Firebase CLI installed globally:

```bash
npm install -g firebase-tools
```

## 1) Create Firebase / Google Cloud Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project (or use existing Google Cloud project)
3. In **Build → Authentication**, enable **Email/Password** sign-in method
4. In **Build → Firestore Database**, create a Firestore database (production mode)
5. In **Project settings → General**, add a Web App and copy Firebase config values

## 2) Configure Environment Variables

Create a local `.env` file from example:

```bash
cp .env.example .env
```

Set values in `.env`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 3) Run Locally

Install dependencies and run dev server:

```bash
npm install
npm run dev
```

Build production assets:

```bash
npm run build
npm run preview
```

## 4) Deploy to Firebase Hosting (Google Cloud)

Login and initialize Firebase project linkage:

```bash
firebase login
firebase use --add
```

Deploy rules, indexes, and hosting:

```bash
npm run build
firebase deploy
```

This deploys:
- Firestore security rules (`firestore.rules`)
- Firestore indexes (`firestore.indexes.json`)
- Static site hosting (`dist`)

## Firestore Data Model

Collection: `notes`

Each note document:

```json
{
  "ownerUid": "firebase_auth_uid",
  "title": "Note title",
  "body": "Note body",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## Security Rules (Example)

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      allow create: if request.auth != null
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.body is string;

      allow read, delete: if request.auth != null
        && resource.data.ownerUid == request.auth.uid;

      allow update: if request.auth != null
        && resource.data.ownerUid == request.auth.uid
        && request.resource.data.ownerUid == resource.data.ownerUid
        && request.resource.data.title is string
        && request.resource.data.body is string;
    }
  }
}
```

## Notes on Security and Best Practices

- Route protection is enforced client-side using a `ProtectedRoute` component.
- Firestore rules enforce actual data security server-side.
- Notes are scoped to authenticated user UID.
- App uses `onAuthStateChanged` to preserve login state across refreshes.

## Production Checklist

- [ ] Authentication Email/Password enabled
- [ ] Firestore database created
- [ ] `.env` configured with correct Firebase web app config
- [ ] Firestore rules and indexes deployed
- [ ] Hosting deployed with SPA rewrite rule

## Exact Commands (Quick Start)

```bash
cp .env.example .env
# edit .env with your Firebase values
npm install
npm run dev
```

```bash
npm run build
firebase deploy
```
