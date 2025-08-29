const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({
            success: true,
            data: user.toJSON()
        });

    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({ error: 'Failed to get user profile' });
    }
});

// Update user profile
router.put('/profile', [
    auth,
    body('firstName').optional().trim().isLength({ min: 2, max: 50 }),
    body('lastName').optional().trim().isLength({ min: 2, max: 50 }),
    body('age').optional().isInt({ min: 16, max: 100 }),
    body('height').optional().isFloat({ min: 120, max: 250 }),
    body('currentWeight').optional().isFloat({ min: 30, max: 300 }),
    body('targetWeight').optional().isFloat({ min: 30, max: 300 }),
    body('activityLevel').optional().isIn(['sedentary', 'lightly-active', 'moderately-active', 'very-active', 'extremely-active']),
    body('fitnessGoal').optional().isIn(['lose', 'maintain', 'gain', 'muscle']),
    body('dietType').optional().isIn(['balanced', 'keto', 'paleo', 'vegan', 'vegetarian', 'mediterranean', 'low-carb', 'high-protein']),
    body('phone').optional().trim()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Update fields
        const updateFields = [
            'firstName', 'lastName', 'age', 'height', 'currentWeight', 'targetWeight',
            'activityLevel', 'fitnessGoal', 'dietType', 'phone', 'allergies', 'medicalConditions'
        ];

        updateFields.forEach(field => {
            if (req.body[field] !== undefined) {
                user[field] = req.body[field];
            }
        });

        // Recalculate nutrition values if relevant fields changed
        const nutritionFields = ['currentWeight', 'height', 'age', 'activityLevel', 'fitnessGoal', 'dietType'];
        if (nutritionFields.some(field => req.body[field] !== undefined)) {
            user.updateCalculatedValues();
        }

        await user.save();

        res.json({
            success: true,
            message: 'Profile updated successfully',
            data: user.toJSON()
        });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// Get user dashboard data
router.get('/dashboard', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Get progress data
        const Progress = require('../models/Progress');
        const progress = await Progress.findOne({ userId: req.user.id });

        const dashboardData = {
            user: {
                name: user.fullName,
                currentWeight: user.currentWeight,
                targetWeight: user.targetWeight,
                fitnessGoal: user.fitnessGoal,
                bmr: user.bmr,
                tdee: user.tdee,
                targetCalories: user.targetCalories,
                macroDistribution: user.macroDistribution
            },
            progress: {
                latestWeight: progress ? progress.latestWeight : user.currentWeight,
                weightTrend: progress ? progress.weightTrend : 0,
                totalWeightEntries: progress ? progress.weightEntries.length : 0,
                totalMeasurements: progress ? progress.measurements.length : 0,
                activeGoals: progress ? progress.fitnessGoals.filter(g => !g.isCompleted).length : 0,
                completedGoals: progress ? progress.fitnessGoals.filter(g => g.isCompleted).length : 0
            },
            recommendations: generateRecommendations(user, progress)
        };

        res.json({
            success: true,
            data: dashboardData
        });

    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).json({ error: 'Failed to get dashboard data' });
    }
});

// Change password
router.put('/change-password', [
    auth,
    body('currentPassword').notEmpty(),
    body('newPassword').isLength({ min: 6 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.user.id).select('+password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Verify current password
        const isCurrentPasswordValid = await user.comparePassword(currentPassword);
        if (!isCurrentPasswordValid) {
            return res.status(400).json({ error: 'Current password is incorrect' });
        }

        // Update password
        user.password = newPassword;
        await user.save();

        res.json({
            success: true,
            message: 'Password changed successfully'
        });

    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({ error: 'Failed to change password' });
    }
});

// Delete account
router.delete('/account', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Delete associated progress data
        const Progress = require('../models/Progress');
        await Progress.deleteOne({ userId: req.user.id });

        // Soft delete user (mark as inactive)
        user.isActive = false;
        user.email = `deleted_${Date.now()}_${user.email}`;
        await user.save();

        res.json({
            success: true,
            message: 'Account deleted successfully'
        });

    } catch (error) {
        console.error('Delete account error:', error);
        res.status(500).json({ error: 'Failed to delete account' });
    }
});

// Helper function to generate personalized recommendations
function generateRecommendations(user, progress) {
    const recommendations = [];

    // Weight management recommendations
    if (user.fitnessGoal === 'lose' && progress && progress.weightTrend > 0) {
        recommendations.push({
            type: 'nutrition',
            priority: 'high',
            title: 'Weight Gain Alert',
            message: 'Your weight has been trending upward. Consider reviewing your meal plan and portion sizes.',
            action: 'Review Diet Plan'
        });
    }

    // Hydration reminder
    recommendations.push({
        type: 'health',
        priority: 'medium',
        title: 'Stay Hydrated',
        message: `Aim for ${Math.round(user.currentWeight * 35)} ml of water daily for optimal health.`,
        action: 'Set Water Reminder'
    });

    // Exercise recommendation based on activity level
    if (user.activityLevel === 'sedentary') {
        recommendations.push({
            type: 'fitness',
            priority: 'high',
            title: 'Increase Activity',
            message: 'Try to add 30 minutes of light activity to your daily routine.',
            action: 'View Exercise Plans'
        });
    }

    // Macro distribution tip
    if (user.dietType === 'high-protein' && user.fitnessGoal === 'muscle') {
        recommendations.push({
            type: 'nutrition',
            priority: 'medium',
            title: 'Protein Timing',
            message: 'Consume protein within 30 minutes after your workouts for optimal muscle building.',
            action: 'Set Workout Reminders'
        });
    }

    return recommendations;
}

module.exports = router;
