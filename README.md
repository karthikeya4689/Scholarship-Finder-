# Scholarship Finder for Underprivileged Students

A comprehensive web application designed to help underprivileged students discover and track scholarship opportunities. Built with React and JSON Server, featuring intelligent filtering, personalized recommendations, and a beautiful, modern UI.

![Scholarship Finder](https://img.shields.io/badge/React-18.x-blue) ![Material UI](https://img.shields.io/badge/Material--UI-5.x-blue) ![JSON Server](https://img.shields.io/badge/JSON--Server-0.17.x-green)

## ✨ Features

### 🔍 Smart Search & Filtering
- **Keyword Search**: Search scholarships by name, field, or description
- **Advanced Filters**: Filter by income level, field of study, location, ethnicity, and award type
- **Real-time Results**: Instant filtering with active filter chips
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### 👤 User Profiles & Personalization
- **Profile Management**: Save your information including income level, field of study, location, and ethnicity
- **Personalized Recommendations**: Get scholarship suggestions based on your profile
- **Favorites Tracking**: Save scholarships to your favorites for easy access
- **LocalStorage Persistence**: Your data is saved locally and persists across sessions

### 📊 Scholarship Details
- **Comprehensive Information**: View full details including eligibility, requirements, and deadlines
- **Deadline Tracking**: See countdown to application deadlines with color-coded urgency
- **Provider Information**: Learn about scholarship providers and organizations
- **Direct Application Links**: Quick access to external application forms

### 🎨 Modern UI/UX
- **Glassmorphism Effects**: Beautiful translucent cards and components
- **Gradient Designs**: Vibrant purple/blue color scheme
- **Smooth Animations**: Micro-interactions and hover effects
- **Toast Notifications**: Real-time feedback for user actions
- **Accessibility**: Screen reader support and keyboard navigation

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd miikniknikn
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

You need to run both the backend and frontend servers:

#### Start the Backend (JSON Server)
```bash
cd backend
npm start
```
The JSON Server will run on `http://localhost:5000`

#### Start the Frontend (React)
```bash
cd frontend
npm run dev
```
The React app will run on `http://localhost:5173`

Open your browser and navigate to `http://localhost:5173` to use the application.

## 📁 Project Structure

```
miikniknikn/
├── backend/
│   ├── db.json              # JSON database with scholarship data
│   └── package.json         # Backend dependencies
│
└── frontend/
    ├── public/              # Static assets
    ├── src/
    │   ├── components/      # Reusable components
    │   │   ├── Navbar.jsx
    │   │   ├── ScholarshipCard.jsx
    │   │   └── FilterPanel.jsx
    │   ├── context/         # React Context for state management
    │   │   └── UserContext.jsx
    │   ├── pages/           # Page components
    │   │   ├── Home.jsx
    │   │   ├── ScholarshipSearch.jsx
    │   │   ├── ScholarshipDetails.jsx
    │   │   └── Profile.jsx
    │   ├── services/        # API services
    │   │   └── api.js
    │   ├── App.jsx          # Main app component
    │   ├── App.css          # Global styles
    │   └── main.jsx         # Entry point
    ├── index.html
    ├── vite.config.js       # Vite configuration
    └── package.json         # Frontend dependencies
```

## 🔌 API Endpoints

The JSON Server provides the following REST API endpoints:

### Scholarships
- `GET /scholarships` - Get all scholarships
- `GET /scholarships/:id` - Get scholarship by ID
- `POST /scholarships` - Create new scholarship (admin)

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/:id` - Update user

## 💾 Data Structure

### Scholarship Object
```json
{
  "id": 1,
  "name": "Scholarship Name",
  "award_amount": "$10,000",
  "deadline": "2025-12-31",
  "eligibility": "Eligibility criteria...",
  "requirements": ["Essay", "Transcript"],
  "field_of_study": "STEM",
  "location": "National",
  "ethnicity": "Minority",
  "income_level": "Low-income",
  "award_type": "Full Tuition",
  "provider": "Organization Name",
  "description": "Description...",
  "link": "https://example.com/apply"
}
```

### User Object
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "income_level": "Low-income",
  "field_of_study": "STEM",
  "location": "California",
  "ethnicity": "Minority",
  "favorites": [1, 5, 7],
  "created_at": "2025-12-01T00:00:00.000Z"
}
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Material-UI (MUI) v5** - Component library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **React Toastify** - Toast notifications
- **date-fns** - Date formatting and manipulation

### Backend
- **JSON Server** - Mock REST API

### Styling
- **Emotion** - CSS-in-JS (MUI dependency)
- **Custom CSS** - Design system with CSS variables

## 🎨 Design System

### Color Palette
- **Primary Gradient**: Purple to Violet (`#667eea` → `#764ba2`)
- **Secondary Gradient**: Pink to Red (`#f093fb` → `#f5576c`)
- **Success Gradient**: Blue to Cyan (`#4facfe` → `#00f2fe`)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Effects
- **Glassmorphism**: Translucent backgrounds with backdrop blur
- **Hover Animations**: Lift and glow effects
- **Transitions**: Smooth 0.3s ease transitions

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔐 Data Persistence

User data is stored in the browser's localStorage:
- `scholarshipFinderUser` - User profile information
- `scholarshipFinderFavorites` - Array of favorite scholarship IDs
- `scholarshipFinderPreferences` - Search preferences

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the production bundle:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Vercel, Netlify, or GitHub Pages

### Backend Deployment (Heroku/Glitch)
1. Create a `server.js` file for production JSON Server
2. Deploy to Heroku or Glitch
3. Update the API base URL in `frontend/src/services/api.js`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Scholarship data is for demonstration purposes
- Icons from Material-UI Icons
- Fonts from Google Fonts

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Made with ❤️ for underprivileged students seeking educational opportunities**
