# SecureFit Project Structure

## 📁 Project Organization

```
securefit/
├── 📱 Secure Fit.apk                 # Android Mobile App (RESTORE THIS FILE)
└── 🌐 SecureFitWebsite/
    └── SecureFitWebsite/
        ├── 📄 index.html              # Main Homepage
        ├── 🧮 simple-diet-calculator.html  # Working Diet Calculator
        ├── 🌟 favicon.svg            # Website Icon
        ├── 📖 README.md              # Project Documentation
        │
        ├── 📁 pages/                 # Static Pages
        │   ├── blog.html            # Blog Page
        │   ├── contact.html         # Contact Page
        │   ├── plan.html            # Original Diet Plan Page
        │   └── signup.html          # User Registration Page
        │
        ├── 📁 css/                  # Stylesheets
        │   ├── blog.css            # Blog Page Styles
        │   ├── contact.css         # Contact Page Styles
        │   ├── plan.css            # Plan Page Styles
        │   └── signup.css          # Signup Page Styles
        │
        ├── 📁 js/                   # JavaScript Files
        │   ├── plan.js             # Original Plan Logic
        │   └── signup.js           # Signup Form Logic
        │
        ├── 📁 assets/               # Static Assets
        │   ├── css/
        │   │   └── style.css       # Main Stylesheet
        │   ├── images/             # Image Files
        │   └── js/
        │       └── script.js       # Main JavaScript
        │
        ├── 📁 backend/              # Node.js Backend API
        │   ├── server.js           # Main Server File
        │   ├── package.json        # Dependencies
        │   ├── .env.example        # Environment Variables Template
        │   ├── models/             # Database Models
        │   │   ├── User.js         # User Model
        │   │   └── Progress.js     # Progress Tracking Model
        │   ├── routes/             # API Routes
        │   │   ├── auth.js         # Authentication Routes
        │   │   ├── nutrition.js    # Nutrition Calculation API
        │   │   ├── progress.js     # Progress Tracking API
        │   │   └── users.js        # User Management API
        │   ├── middleware/         # Express Middleware
        │   │   └── auth.js         # JWT Authentication
        │   └── node_modules/       # Dependencies (auto-generated)
        │
        └── 📁 .vscode/              # VS Code Settings
```

## 🗑️ Files Removed (Cleanup):
- ❌ `__MACOSX/` - Mac system files (not needed on Windows)
- ❌ `.DS_Store` - Mac metadata file
- ❌ `blog 2.html` - Duplicate blog file
- ❌ `enhanced-diet-calculator.html` - Complex version (wasn't working)
- ❌ `enhanced-diet-calculator.js` - Complex calculator logic
- ❌ `enhanced-diet.css` - Complex calculator styles
- ❌ `nutrition-database.js` - Complex nutrition data

## 🎯 Current Working Features:
1. **Simple Diet Calculator** (`simple-diet-calculator.html`) - ✅ WORKING
2. **Backend API** (`backend/`) - ✅ Complete with authentication, nutrition APIs
3. **Static Website** - ✅ Homepage, blog, contact, signup pages
4. **Mobile App** - ❗ APK file needs to be restored

## 🚀 How to Run:
1. **Website**: `python -m http.server 8000` from main directory
2. **Backend**: `cd backend && npm start`
3. **Diet Calculator**: Navigate to `http://localhost:8000/simple-diet-calculator.html`

## 🔧 Next Steps:
1. Restore `Secure Fit.apk` file to project root
2. Update file paths in HTML files to match new structure
3. Test all functionality after reorganization
