# SheCan Intern Portal

A modern fundraising intern portal built with React, Firebase, and GitHub Actions for automated deployment.

## Features

### For Interns
- **User Authentication**: Simple login system with mock authentication
- **Dashboard**: Personal fundraising stats and progress tracking
- **Rewards System**: Unlockable badges based on fundraising milestones
- **Leaderboard**: Compare performance with other interns

### For Admins
- **Admin Authentication**: Secure admin login with role-based access
- **Intern Management**: Add, edit, and delete intern accounts with real Firestore database
- **Leaderboard Monitoring**: View all interns and their fundraising progress
- **User Credentials**: Set passwords for new interns
- **Database Management**: All data stored in Firestore 'interns' collection

### General
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface with gradient backgrounds
- **Role-Based Access**: Separate interfaces for admins and interns

## Tech Stack

- **Frontend**: React 18 with functional components and hooks
- **Routing**: React Router v6 for navigation
- **Backend**: Firebase Firestore (configured for future use)
- **Styling**: Custom CSS with modern design patterns
- **Deployment**: GitHub Actions for automated deployment to GitHub Pages

## Demo Credentials

For testing purposes, use these demo credentials:

### Admin Access
- **Email**: admin@shecan.com
- **Password**: admin123

**Note**: Admin will create all intern accounts through the admin dashboard. Interns can only log in with accounts created by the admin.

## Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/SheCan-intern-portal.git
   cd SheCan-intern-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.js     # Main dashboard with stats and rewards
│   ├── Leaderboard.js   # Leaderboard component
│   ├── Login.js         # Authentication component
│   ├── Navigation.js    # Navigation bar
│   └── *.css           # Component-specific styles
├── contexts/            # React contexts
│   └── AuthContext.js   # Authentication state management
├── firebase/            # Firebase configuration and data
│   ├── config.js        # Firebase setup
│   └── data.js          # Data service and dummy data
├── App.js              # Main application component
├── App.css             # Global styles
├── index.js            # Application entry point
└── index.css           # Base styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (irreversible)
- `npm run deploy` - Deploys to GitHub Pages (requires gh-pages setup)

## Deployment

### GitHub Pages (Automated)

The application is configured for automated deployment to GitHub Pages using GitHub Actions. Every push to the main branch triggers a build and deployment.

#### Prerequisites

1. **Enable GitHub Pages** in your repository settings
2. **Set source to GitHub Actions** in the Pages settings
3. **Set up environment variables** as repository secrets (see Environment Variables Setup section)

#### Deployment Steps

1. **Push your code to the main branch**
2. **GitHub Actions will automatically**:
   - Install dependencies
   - Build the application with environment variables
   - Deploy to GitHub Pages

#### Manual Deployment

If you prefer manual deployment:

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the build folder** to your preferred hosting service

#### Troubleshooting

- **Build fails**: Check that all required environment variables are set as repository secrets
- **Firebase not working**: Verify Firebase configuration in environment variables
- **Page not loading**: Ensure GitHub Pages is enabled and set to GitHub Actions source

## Environment Variables Setup

### Local Development

1. **Create a `.env` file** in the root directory with your Firebase configuration values.
2. **Add the following environment variables** to your `.env` file:

   ```bash
   # Firebase Configuration
   REACT_APP_FIREBASE_API_KEY=your_firebase_api_key_here
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789012
   REACT_APP_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop

   # App Configuration
   REACT_APP_APP_NAME=SheCan Intern Portal
   REACT_APP_APP_VERSION=1.0.0
   REACT_APP_APP_ENV=development

   # GitHub Pages Configuration
   REACT_APP_HOMEPAGE=https://yourusername.github.io/SheCan-intern-portal
   ```

### GitHub Actions Deployment

To deploy with GitHub Actions, you need to set up the following secrets in your GitHub repository:

1. **Go to your repository settings** → **Secrets and variables** → **Actions**
2. **Add the following repository secrets**:

   - `REACT_APP_FIREBASE_API_KEY` - Your Firebase API key
   - `REACT_APP_FIREBASE_AUTH_DOMAIN` - Your Firebase auth domain
   - `REACT_APP_FIREBASE_PROJECT_ID` - Your Firebase project ID
   - `REACT_APP_FIREBASE_STORAGE_BUCKET` - Your Firebase storage bucket
   - `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` - Your Firebase messaging sender ID
   - `REACT_APP_FIREBASE_APP_ID` - Your Firebase app ID
   - `REACT_APP_APP_NAME` - Your app name (e.g., "SheCan Intern Portal")
   - `REACT_APP_APP_VERSION` - Your app version (e.g., "1.0.0")
   - `REACT_APP_APP_ENV` - Environment (e.g., "production")
   - `REACT_APP_HOMEPAGE` - Your GitHub Pages URL (e.g., "https://yourusername.github.io/SheCan-intern-portal")

### Database Structure

The application uses Firestore with the following collection structure:

### `interns` Collection
Each intern document contains:
- `username` (name_year format, e.g., "sarah_2025")
- `password` (set by admin)
- `joinDate` (server timestamp)
- `referralCode` (name2025 format, e.g., "sarah2025")
- `donationsRaised` (number, default 0)
- `name` (full name)
- `email` (login email)

## Firebase Configuration

To use real Firebase data:

1. **Create a Firebase project** at [Firebase Console](https://console.firebase.google.com/)
2. **Enable Firestore Database**
3. **Get your Firebase config** from Project Settings → General → Your apps
4. **Set up environment variables** as described above
5. **Admin will create all intern data** through the admin dashboard

## Customization

### Adding New Interns

Edit the `dummyInterns` array in `src/firebase/data.js`:

```javascript
{
  id: '6',
  name: 'New Intern Name',
  email: 'new.intern@example.com',
  referralCode: 'newintern2025',
  amountRaised: 1500,
  avatar: 'https://via.placeholder.com/150/COLOR/FFFFFF?text=NI'
}
```

### Modifying Rewards

Update the `rewards` array in `src/firebase/data.js`:

```javascript
{
  id: 6,
  name: 'Custom Badge',
  description: 'Raise $X to unlock',
  threshold: 1000,
  icon: '🏆',
  unlocked: false
}
```

### Styling Changes

- Global styles: `src/App.css`
- Component-specific styles: `src/components/*.css`
- Color scheme: Update CSS custom properties in component files

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support or questions, please open an issue in the GitHub repository.

---

**Note**: This is a demo application with mock authentication and dummy data. For production use, implement proper authentication and connect to a real database. 
