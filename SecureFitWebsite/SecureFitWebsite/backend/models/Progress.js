const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    
    // Weight Tracking
    weightEntries: [{
        weight: {
            type: Number,
            required: true,
            min: 30,
            max: 300
        },
        date: {
            type: Date,
            required: true
        },
        note: {
            type: String,
            maxlength: 200
        }
    }],
    
    // Body Measurements
    measurements: [{
        date: {
            type: Date,
            required: true
        },
        chest: Number,
        waist: Number,
        hips: Number,
        thighs: Number,
        arms: Number,
        neck: Number,
        bodyFatPercentage: Number
    }],
    
    // Photos
    progressPhotos: [{
        date: {
            type: Date,
            required: true
        },
        frontPhoto: String,
        sidePhoto: String,
        backPhoto: String,
        notes: String
    }],
    
    // Fitness Achievements
    fitnessGoals: [{
        goal: {
            type: String,
            required: true
        },
        targetValue: {
            type: Number,
            required: true
        },
        currentValue: {
            type: Number,
            default: 0
        },
        unit: {
            type: String,
            required: true
        },
        category: {
            type: String,
            enum: ['weight', 'strength', 'endurance', 'flexibility', 'other'],
            required: true
        },
        deadline: Date,
        isCompleted: {
            type: Boolean,
            default: false
        },
        completedAt: Date
    }],
    
    // Weekly Summaries
    weeklySummaries: [{
        weekStartDate: {
            type: Date,
            required: true
        },
        weekEndDate: {
            type: Date,
            required: true
        },
        averageCalories: Number,
        averageProtein: Number,
        averageCarbs: Number,
        averageFats: Number,
        workoutDays: Number,
        averageWeight: Number,
        weightChange: Number,
        notes: String
    }],
    
    // Monthly Reports
    monthlyReports: [{
        month: {
            type: Number,
            required: true,
            min: 1,
            max: 12
        },
        year: {
            type: Number,
            required: true
        },
        startWeight: Number,
        endWeight: Number,
        weightChange: Number,
        averageCalories: Number,
        totalWorkouts: Number,
        goalsAchieved: Number,
        notes: String,
        generatedAt: {
            type: Date,
            default: Date.now
        }
    }]
}, {
    timestamps: true
});

// Indexes for performance
progressSchema.index({ userId: 1 });
progressSchema.index({ 'weightEntries.date': -1 });
progressSchema.index({ 'measurements.date': -1 });
progressSchema.index({ createdAt: -1 });

// Virtual for latest weight
progressSchema.virtual('latestWeight').get(function() {
    if (this.weightEntries && this.weightEntries.length > 0) {
        const sorted = this.weightEntries.sort((a, b) => new Date(b.date) - new Date(a.date));
        return sorted[0].weight;
    }
    return null;
});

// Virtual for weight trend (last 7 entries)
progressSchema.virtual('weightTrend').get(function() {
    if (this.weightEntries && this.weightEntries.length >= 2) {
        const sorted = this.weightEntries.sort((a, b) => new Date(b.date) - new Date(a.date));
        const recent = sorted.slice(0, 7);
        const latest = recent[0].weight;
        const oldest = recent[recent.length - 1].weight;
        return latest - oldest;
    }
    return 0;
});

// Method to add weight entry
progressSchema.methods.addWeightEntry = function(weight, date, note) {
    this.weightEntries.push({
        weight,
        date: date || new Date(),
        note
    });
    
    // Keep only last 365 entries
    if (this.weightEntries.length > 365) {
        this.weightEntries = this.weightEntries
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 365);
    }
    
    return this.save();
};

// Method to add measurements
progressSchema.methods.addMeasurements = function(measurements, date) {
    this.measurements.push({
        ...measurements,
        date: date || new Date()
    });
    
    // Keep only last 52 entries (weekly for a year)
    if (this.measurements.length > 52) {
        this.measurements = this.measurements
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 52);
    }
    
    return this.save();
};

// Method to calculate BMI from latest measurements
progressSchema.methods.calculateBMI = function(height) {
    const latestWeight = this.latestWeight;
    if (latestWeight && height) {
        const heightInMeters = height / 100;
        return latestWeight / (heightInMeters * heightInMeters);
    }
    return null;
};

// Method to get weight statistics
progressSchema.methods.getWeightStats = function(days = 30) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    const recentEntries = this.weightEntries.filter(entry => 
        new Date(entry.date) >= cutoffDate
    ).sort((a, b) => new Date(a.date) - new Date(b.date));
    
    if (recentEntries.length === 0) return null;
    
    const weights = recentEntries.map(entry => entry.weight);
    const startWeight = weights[0];
    const endWeight = weights[weights.length - 1];
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);
    const avgWeight = weights.reduce((sum, weight) => sum + weight, 0) / weights.length;
    
    return {
        period: days,
        startWeight,
        endWeight,
        weightChange: endWeight - startWeight,
        minWeight,
        maxWeight,
        avgWeight: Math.round(avgWeight * 10) / 10,
        totalEntries: recentEntries.length
    };
};

// Method to generate weekly summary
progressSchema.methods.generateWeeklySummary = function(startDate, nutritionData) {
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 6);
    
    const weeklyEntries = this.weightEntries.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= startDate && entryDate <= endDate;
    });
    
    const averageWeight = weeklyEntries.length > 0 
        ? weeklyEntries.reduce((sum, entry) => sum + entry.weight, 0) / weeklyEntries.length
        : null;
    
    const summary = {
        weekStartDate: startDate,
        weekEndDate: endDate,
        averageWeight: averageWeight ? Math.round(averageWeight * 10) / 10 : null,
        weightChange: weeklyEntries.length >= 2 
            ? weeklyEntries[weeklyEntries.length - 1].weight - weeklyEntries[0].weight
            : 0,
        ...nutritionData
    };
    
    this.weeklySummaries.push(summary);
    return this.save();
};

module.exports = mongoose.model('Progress', progressSchema);
