# 🏋️‍♂️ SecureFit - Complete Fitness Solution

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/Frontend-HTML5%20%7C%20CSS3%20%7C%20JavaScript-blue.svg)](https://developer.mozilla.org/en-US/docs/Web)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-green.svg)](https://www.mongodb.com/)

## 📱 Overview

SecureFit is a comprehensive fitness and nutrition platform that includes both a **mobile app** (Android) and a **web application** with advanced diet calculation features. The platform helps users track their fitness goals, calculate personalized nutrition plans, and maintain a healthy lifestyle.

## ✨ Features

### 🌐 Web Application
- **Advanced Diet Calculator**: BMR/TDEE calculation with personalized macro distribution
- **Multi-Diet Support**: Balanced, Keto, Paleo, Vegan, Mediterranean, and more
- **Interactive Charts**: Visual representation of macro nutrients using Chart.js
- **Responsive Design**: Modern, mobile-friendly interface
- **Goal-Based Planning**: Weight loss, maintenance, gain, and muscle building

### 📱 Mobile Application
- **Android App**: Native Android application (APK included)
- **Cross-Platform Compatibility**: Seamless experience across devices

### 🔧 Backend API
- **RESTful API**: Complete backend with Node.js and Express
- **User Authentication**: JWT-based secure authentication
- **Progress Tracking**: Monitor user fitness progress over time
- **Nutrition Database**: Comprehensive food and macro database
- **MongoDB Integration**: Scalable data storage solution

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - Interactive functionality
- **Chart.js** - Data visualization

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

### Mobile
- **Android** - Native mobile application

## 📁 Project Structure

```
securefit/
├── 📱 Secure Fit.apk                 # Android Mobile App
└── 🌐 SecureFitWebsite/
    └── SecureFitWebsite/
        ├── 📄 index.html              # Main Homepage
        ├── 🧮 simple-diet-calculator.html  # Diet Calculator
        ├── 📁 pages/                 # Static Pages
        ├── 📁 css/                   # Stylesheets
        ├── 📁 js/                    # JavaScript Files
        ├── 📁 assets/                # Static Assets
        └── 📁 backend/               # Node.js Backend API
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB
- Python 3.x (for local server)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/securefit.git
   cd securefit
   ```

2. **Install backend dependencies**
   ```bash
   cd SecureFitWebsite/SecureFitWebsite/backend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB connection string and JWT secret
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```

5. **Start the frontend server**
   ```bash
   cd ..
   python -m http.server 8000
   ```

6. **Access the application**
   - Web App: `http://localhost:8000`
   - Diet Calculator: `http://localhost:8000/simple-diet-calculator.html`
   - API: `http://localhost:5000`

## 📊 Diet Calculator Features

### Supported Calculations
- **BMR (Basal Metabolic Rate)**: Mifflin-St Jeor Equation
- **TDEE (Total Daily Energy Expenditure)**: Activity-based multipliers
- **Macro Distribution**: Customized for different diet types
- **Goal-Based Adjustments**: Calorie surplus/deficit calculations

### Supported Diet Types
- 🥗 Balanced Diet
- 🥑 Ketogenic
- 🍖 Paleo
- 🌱 Vegan
- 🧀 Vegetarian
- 🫒 Mediterranean
- 🥩 High Protein
- 🌾 Low Carb

## 🔐 API Endpoints

### Authentication
```
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
```

### Nutrition
```
GET  /api/nutrition/calculate    # Calculate nutrition plan
POST /api/nutrition/meals        # Get meal recommendations
```

### Progress Tracking
```
GET  /api/progress/:userId       # Get user progress
POST /api/progress/log           # Log progress entry
```

## 📱 Mobile App Installation

1. Download the `Secure Fit.apk` file
2. Enable "Unknown Sources" in Android settings
3. Install the APK file
4. Launch SecureFit mobile app

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Chart.js for beautiful data visualizations
- MongoDB for robust data storage
- Express.js community for excellent documentation
- All contributors who helped improve this project

## 📸 Screenshots

### Web Diet Calculator
![Diet Calculator](https://via.placeholder.com/800x400?text=Diet+Calculator+Screenshot)

### Mobile App
![Mobile App](https://via.placeholder.com/400x800?text=Mobile+App+Screenshot)

---

⭐ **Star this repository if you found it helpful!**
