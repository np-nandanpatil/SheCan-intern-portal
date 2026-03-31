The existing README does not accurately reflect the actual codebase. Here's a corrected README.md:

# SheCan Intern Portal

A modern fundraising intern portal built with React and Firebase, featuring role-based authentication, real-time data management, and automated deployment capabilities.

## Features

### For Interns
- **Secure Authentication**: Login system with Firebase Firestore integration
- **Personal Dashboard**: View fundraising stats, progress tracking, and earned rewards
- **Rewards System**: Unlockable badges based on fundraising milestones
- **Real-time Leaderboard**: Compare performance with other interns with live data
- **Referral Code System**: Personal referral codes for tracking donations

### For Admins
- **Admin Authentication**: Secure admin login with hardcoded credentials
- **Complete Intern Management**: Add, edit, update, and delete intern accounts
- **Real-time Database Operations**: All operations directly interact with Firestore
- **Automatic Data Generation**: Username and referral code generation for new interns
- **Live Monitoring**: Real-time view of all interns and their fundraising progress

### General
- **Responsive Design**: Mobile-first design that works on all devices
- **Role-Based Routing**: Separate protected routes for admins and interns
- **Real-time Data**: Live updates from Firestore database
- **Modern UI**: Clean interface with gradient backgrounds and modern CSS

## Tech Stack

- **Frontend**: React 18 with functional components and hooks
- **Routing**: React Router v6 with protected routes
- **Database**: Firebase Firestore for real-time data storage
- **State Management**: React Context API for authentication
- **Styling**: Custom CSS with modern design patterns
- **Deployment**: GitHub Pages ready with environment variable support

## Demo Credentials

### Admin Access
- **Email**: admin@shecan.org
- **Password**: admin123

**Note**: Intern accounts must be created by the admin through the admin dashboard. Interns cannot self-register.

## Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Firebase project with Firestore enabled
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

3. **Set up Firebase configuration**
   Create a `.env` file in the root directory:
   ```bash
   REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789012
   REACT_APP_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## Project Structure

```
src/
├── components/              # React components
│   ├── AdminDashboard.js   # Admin interface for managing interns
│   ├── Dashboard.js        # Intern dashboard with stats and rewards
│   ├── Leaderboard.js      # Real-time leaderboard component
│   ├── Login.js            # Authentication component
│   ├── Navigation.js       # Navigation bar for interns
│   └── *.css              # Component-specific styles
├── contexts/
│   └── AuthContext.js      # Authentication state management
├── firebase/
│   ├── config.js           # Firebase configuration
│   └── firestore.js        # Database operations and authentication
├── App.js                  # Main app with routing
├── App.css                 # Global styles
├── index.js                # Application entry point
└── index.css               # Base styles
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (irreversible)
- `npm run deploy` - Deploys to GitHub Pages

## Database Structure

### Firestore Collections

#### `interns` Collection
Each intern document contains:
```javascript
{
  name: "Full Name",
  email: "intern@example.com",
  password: "intern_password",
  username: "generated_username",
  referralCode: "generatedcode2025",
  donationsRaised: 0,
  joinDate: serverTimestamp()
}
```

### Admin Data
Admin users are currently hardcoded in `firestore.js`:
```javascript
{
  id: "admin1",
  name: "Admin User", 
  email: "admin@shecan.org",
  password: "admin123",
  role: "admin"
}
```

## Key Features Implementation

### Authentication System
- **Admin Authentication**: Hardcoded credentials in `firestore.js`
- **Intern Authentication**: Firestore-based with email/password
- **Route Protection**: Separate routes for admin and intern interfaces
- **Persistent Sessions**: localStorage-based session management

### Admin Functions
- **Add Intern**: Creates new intern with auto-generated username/referral code
- **Update Intern**: Modify intern details and donation amounts
- **Delete Intern**: Remove intern accounts from Firestore
- **View All**: Real-time list of all interns with sorting

### Intern Functions  
- **View Stats**: Personal fundraising statistics
- **Rewards System**: Badge unlocking based on donation thresholds
- **Leaderboard**: Live ranking among all interns
- **Profile Management**: View personal information and referral code

## Deployment

### GitHub Pages Setup

1. **Update package.json homepage**:
   ```json
   "homepage": "https://yourusername.github.io/SheCan-intern-portal"
   ```

2. **Set up GitHub repository secrets** for Firebase configuration:
   - `REACT_APP_FIREBASE_API_KEY`
   - `REACT_APP_FIREBASE_AUTH_DOMAIN`
   - `REACT_APP_FIREBASE_PROJECT_ID`
   - `REACT_APP_FIREBASE_STORAGE_BUCKET`
   - `REACT_APP_FIREBASE_MESSAGING_SENDER_ID`
   - `REACT_APP_FIREBASE_APP_ID`

3. **Deploy**:
   ```bash
   npm run deploy
   ```

## Firebase Configuration

1. **Create Firebase Project** at [Firebase Console](https://console.firebase.google.com/)
2. **Enable Firestore Database** 
3. **Set up Firestore rules**:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /interns/{document} {
         allow read, write: if true; // Configure based on your security needs
       }
     }
   }
   ```

## Customization

### Adding Reward Tiers
Modify the rewards system in `firestore.js`:
```javascript
const rewards = [
  { id: 1, name: 'First Donation', threshold: 100, icon: '🌟' },
  { id: 2, name: 'Rising Star', threshold: 500, icon: '⭐' },
  // Add more tiers...
];
```

### Styling Changes
- **Global styles**: `src/App.css`
- **Component styles**: Individual `.css` files in `src/components/`
- **Colors**: CSS custom properties throughout component files

## Security Considerations

⚠️ **Important**: This application currently uses:
- Hardcoded admin credentials
- Basic password storage (not hashed)
- Simple authentication flow

For production use:
- Implement Firebase Authentication
- Use password hashing
- Add proper security rules
- Implement HTTPS enforcement

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)