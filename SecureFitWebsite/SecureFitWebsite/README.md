# SecureFit - Advanced Diet & Nutrition Calculator

A comprehensive fitness and nutrition web application with advanced BMR/TDEE calculations, personalized meal planning, progress tracking, and extensive nutritional database.

## 🌟 Features Implemented

### 1. BMR/TDEE Calculation
- **Accurate Metabolic Rate Calculation**: Uses Mifflin-St Jeor Equation for precise BMR calculation
- **Activity Level Multipliers**: 5 different activity levels from sedentary to extremely active
- **Goal-Based Calorie Adjustment**: Automatic calorie adjustment for weight loss (-500), maintenance (0), weight gain (+500), or muscle building (+300)
- **Real-time Updates**: Instant recalculation when user inputs change

### 2. Macro Distribution
- **Diet-Specific Macros**: 8 different diet types with customized macro ratios:
  - Balanced Diet (25% protein, 45% carbs, 30% fats)
  - Ketogenic (25% protein, 5% carbs, 70% fats)
  - Paleo (30% protein, 30% carbs, 40% fats)
  - Vegan (20% protein, 55% carbs, 25% fats)
  - Vegetarian (22% protein, 50% carbs, 28% fats)
  - Mediterranean (20% protein, 45% carbs, 35% fats)
  - Low-Carb (30% protein, 20% carbs, 50% fats)
  - High-Protein (35% protein, 35% carbs, 30% fats)
- **Goal Optimization**: Automatically adjusts protein intake for muscle building goals
- **Visual Charts**: Interactive doughnut charts showing macro distribution
- **Gram Calculations**: Converts percentages to actual grams based on calorie targets

### 3. Weekly Meal Planning
- **7-Day Meal Plans**: Complete weekly meal schedules with breakfast, lunch, dinner, and snacks
- **Diet-Specific Options**: Meals filtered by chosen diet type and restrictions
- **Calorie Distribution**: Smart allocation of daily calories across meals (25% breakfast, 35% lunch, 30% dinner, 10% snacks)
- **Multiple Options**: 3 meal options per meal time for variety
- **Dietary Restrictions**: Automatic filtering based on allergies and medical conditions

### 4. Nutritional Database
- **Comprehensive Food Database**: 25+ detailed meal options across all meal types
- **Detailed Nutrition Info**: Complete macronutrient profiles for each food item
- **Ingredient Lists**: Full ingredient breakdown for grocery list generation
- **Allergen Information**: Clear allergen labeling for safety
- **Medical Condition Filtering**: Special considerations for diabetes, hypertension, heart disease

### 5. Dietary Restrictions Support
- **Allergy Management**: Support for 6 common allergens (nuts, dairy, gluten, shellfish, eggs, soy)
- **Medical Conditions**: Considerations for diabetes, hypertension, heart disease, thyroid issues
- **Diet Types**: 8 comprehensive diet plans with appropriate meal suggestions
- **Smart Filtering**: Automatic meal exclusion based on restrictions

### 6. Progress Tracking
- **Weight Logging**: Simple weight entry with date and optional notes
- **Visual Charts**: Line charts showing weight trends over time
- **Statistical Analysis**: Weight change calculations, averages, min/max values
- **Data Persistence**: Local storage for offline access
- **Export Functionality**: Download progress data as text files

### 7. Grocery List Generation
- **Automatic Generation**: Creates shopping lists from weekly meal plans
- **Organized Categories**: Groups items by food category (Proteins, Vegetables, Fruits, etc.)
- **Quantity Calculations**: Smart quantity aggregation across all meals
- **Convenient Format**: Easy-to-read grocery list for shopping

## 🏗️ Backend Architecture

### Database Models
- **User Model**: Complete user profiles with nutritional calculations
- **Progress Model**: Weight tracking, measurements, goals, and analytics
- **Comprehensive Validation**: Input validation and data integrity

### API Endpoints
- **Nutrition APIs**: Calculate plans, meal suggestions, database search
- **Progress APIs**: Weight logging, statistics, goal tracking
- **User Management**: Registration, authentication, profile management
- **Authentication**: JWT-based secure authentication system

### Advanced Features
- **Real-time Calculations**: Server-side BMR/TDEE calculations
- **Data Analytics**: Progress statistics and trend analysis
- **Export Functionality**: CSV and JSON export options
- **Security**: Input validation, rate limiting, password hashing

## 🎨 Frontend Features

### User Interface
- **Multi-Step Form**: Intuitive step-by-step data collection
- **Responsive Design**: Mobile-friendly interface
- **Interactive Charts**: Chart.js integration for data visualization
- **Modern Styling**: Professional UI with smooth animations

### User Experience
- **Form Validation**: Client-side validation with helpful error messages
- **Loading States**: Visual feedback during calculations
- **Modal Dialogs**: Clean weight logging interface
- **Progress Animations**: Smooth transitions between sections

## 📊 Data Visualization

### Charts & Analytics
- **Macro Distribution Charts**: Doughnut charts with custom colors
- **Progress Line Charts**: Weight tracking over time
- **Statistics Dashboard**: Key metrics and trend analysis
- **Color-Coded Data**: Intuitive color schemes for different data types

## 🔒 Security Features

### Data Protection
- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive server-side validation
- **Rate Limiting**: API abuse prevention

### Privacy
- **Local Storage**: Progress data stored locally for privacy
- **Data Export**: User-controlled data portability
- **Account Management**: Self-service account deletion

## 🚀 Technology Stack

### Frontend
- **HTML5**: Semantic markup with modern features
- **CSS3**: Advanced styling with custom properties and animations
- **Vanilla JavaScript**: No framework dependencies for better performance
- **Chart.js**: Professional data visualization library

### Backend
- **Node.js**: Server-side JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database for flexible data storage
- **Mongoose**: ODM for MongoDB with schema validation
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing library

## 📱 Responsive Design

### Mobile Optimization
- **Flexible Grid Layouts**: CSS Grid and Flexbox for responsive design
- **Touch-Friendly Interface**: Optimized for mobile interactions
- **Readable Typography**: Scalable fonts and appropriate sizing
- **Efficient Navigation**: Mobile-first navigation patterns

## 🧪 Advanced Calculations

### Scientific Accuracy
- **Mifflin-St Jeor Equation**: Most accurate BMR calculation method
- **Activity Multipliers**: Research-based TDEE calculations
- **Macro Distributions**: Nutritionally balanced ratios for each diet type
- **Calorie Adjustments**: Safe and effective weight management calculations

## 📈 Progress Analytics

### Comprehensive Tracking
- **Weight Trends**: Visual representation of weight changes
- **Statistical Analysis**: Average, minimum, maximum calculations
- **Goal Monitoring**: Progress towards fitness objectives
- **Data Export**: Download data for external analysis

## 🍽️ Meal Planning Intelligence

### Smart Meal Selection
- **Calorie Matching**: Meals selected to match target calories
- **Dietary Compliance**: Automatic filtering by diet type and restrictions
- **Variety Optimization**: Different meals each day for balanced nutrition
- **Practical Portions**: Realistic serving sizes and quantities

## 🛒 Grocery List Features

### Shopping Optimization
- **Category Organization**: Logical grouping for efficient shopping
- **Quantity Aggregation**: Combined quantities across all meals
- **Unit Standardization**: Consistent measurement units
- **Print-Friendly Format**: Easy-to-use shopping lists

## 🔧 Setup Instructions

### Frontend
1. Open `enhanced-diet-calculator.html` in a web browser
2. All dependencies are loaded via CDN (Chart.js)
3. No build process required

### Backend
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and configure
3. Start MongoDB server
4. Run: `npm start` or `npm run dev`

## 🌐 API Documentation

### Nutrition Endpoints
- `POST /api/nutrition/calculate-plan` - Calculate complete nutrition plan
- `POST /api/nutrition/meal-suggestions` - Get meal suggestions
- `GET /api/nutrition/search` - Search nutrition database

### Progress Endpoints
- `POST /api/progress/weight` - Log weight entry
- `GET /api/progress/stats` - Get weight statistics
- `GET /api/progress/analytics` - Comprehensive progress analytics

### User Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## 🎯 Future Enhancements

### Planned Features
- **Barcode Scanning**: Food identification via camera
- **Recipe Database**: Expandable meal options
- **Social Features**: Community and sharing
- **Wearable Integration**: Fitness tracker synchronization
- **AI Recommendations**: Machine learning-based suggestions

---

## 🤝 Contributing

This project demonstrates advanced nutrition calculation and meal planning capabilities. The modular architecture allows for easy extension and customization.

## 📄 License

This project is part of the SecureFit fitness and nutrition platform.
