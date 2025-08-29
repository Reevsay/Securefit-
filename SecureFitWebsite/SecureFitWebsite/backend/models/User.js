const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    // Basic Information
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    phone: {
        type: String,
        trim: true
    },
    
    // Physical Information
    age: {
        type: Number,
        required: true,
        min: 16,
        max: 100
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female', 'other']
    },
    height: {
        type: Number,
        required: true,
        min: 120,
        max: 250
    },
    currentWeight: {
        type: Number,
        required: true,
        min: 30,
        max: 300
    },
    targetWeight: {
        type: Number,
        min: 30,
        max: 300
    },
    
    // Activity & Goals
    activityLevel: {
        type: String,
        required: true,
        enum: ['sedentary', 'lightly-active', 'moderately-active', 'very-active', 'extremely-active']
    },
    fitnessGoal: {
        type: String,
        required: true,
        enum: ['lose', 'maintain', 'gain', 'muscle']
    },
    gymFrequency: {
        type: String,
        enum: ['daily', 'weekly', 'monthly', 'rarely', 'never']
    },
    
    // Dietary Information
    dietType: {
        type: String,
        required: true,
        enum: ['balanced', 'keto', 'paleo', 'vegan', 'vegetarian', 'mediterranean', 'low-carb', 'high-protein']
    },
    allergies: [{
        type: String,
        enum: ['nuts', 'dairy', 'gluten', 'shellfish', 'eggs', 'soy']
    }],
    medicalConditions: [{
        type: String,
        enum: ['diabetes', 'hypertension', 'heart-disease', 'thyroid']
    }],
    
    // Calculated Values
    bmr: {
        type: Number
    },
    tdee: {
        type: Number
    },
    targetCalories: {
        type: Number
    },
    macroDistribution: {
        protein: { type: Number },
        carbs: { type: Number },
        fats: { type: Number }
    },
    
    // Account Settings
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    emailVerificationToken: {
        type: String
    },
    passwordResetToken: {
        type: String
    },
    passwordResetExpires: {
        type: Date
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastLogin: {
        type: Date
    },
    
    // Preferences
    unitSystem: {
        type: String,
        enum: ['metric', 'imperial'],
        default: 'metric'
    },
    timezone: {
        type: String,
        default: 'UTC'
    },
    notifications: {
        email: { type: Boolean, default: true },
        push: { type: Boolean, default: true },
        reminders: { type: Boolean, default: true }
    }
}, {
    timestamps: true
});

// Index for performance
userSchema.index({ email: 1 });
userSchema.index({ createdAt: -1 });

// Virtual for full name
userSchema.virtual('fullName').get(function() {
    return `${this.firstName} ${this.lastName}`;
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcrypt.genSalt(12);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

// Calculate BMR using Mifflin-St Jeor Equation
userSchema.methods.calculateBMR = function() {
    if (this.gender === 'male') {
        this.bmr = 10 * this.currentWeight + 6.25 * this.height - 5 * this.age + 5;
    } else {
        this.bmr = 10 * this.currentWeight + 6.25 * this.height - 5 * this.age - 161;
    }
    return this.bmr;
};

// Calculate TDEE
userSchema.methods.calculateTDEE = function() {
    const activityMultipliers = {
        'sedentary': 1.2,
        'lightly-active': 1.375,
        'moderately-active': 1.55,
        'very-active': 1.725,
        'extremely-active': 1.9
    };
    
    if (!this.bmr) this.calculateBMR();
    this.tdee = this.bmr * activityMultipliers[this.activityLevel];
    return this.tdee;
};

// Calculate target calories based on goal
userSchema.methods.calculateTargetCalories = function() {
    const adjustments = {
        'lose': -500,
        'maintain': 0,
        'gain': 500,
        'muscle': 300
    };
    
    if (!this.tdee) this.calculateTDEE();
    this.targetCalories = this.tdee + adjustments[this.fitnessGoal];
    return this.targetCalories;
};

// Set macro distribution based on diet type
userSchema.methods.setMacroDistribution = function() {
    const distributions = {
        'balanced': { protein: 25, carbs: 45, fats: 30 },
        'keto': { protein: 25, carbs: 5, fats: 70 },
        'paleo': { protein: 30, carbs: 30, fats: 40 },
        'vegan': { protein: 20, carbs: 55, fats: 25 },
        'vegetarian': { protein: 22, carbs: 50, fats: 28 },
        'mediterranean': { protein: 20, carbs: 45, fats: 35 },
        'low-carb': { protein: 30, carbs: 20, fats: 50 },
        'high-protein': { protein: 35, carbs: 35, fats: 30 }
    };
    
    let macros = distributions[this.dietType] || distributions['balanced'];
    
    // Adjust for muscle building goal
    if (this.fitnessGoal === 'muscle') {
        macros.protein = Math.min(macros.protein + 10, 40);
        macros.carbs = Math.max(macros.carbs - 5, 20);
        macros.fats = 100 - macros.protein - macros.carbs;
    }
    
    this.macroDistribution = macros;
    return this.macroDistribution;
};

// Update all calculated values
userSchema.methods.updateCalculatedValues = function() {
    this.calculateBMR();
    this.calculateTDEE();
    this.calculateTargetCalories();
    this.setMacroDistribution();
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
    const userObject = this.toObject();
    delete userObject.password;
    delete userObject.emailVerificationToken;
    delete userObject.passwordResetToken;
    return userObject;
};

module.exports = mongoose.model('User', userSchema);
