const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Progress = require('../models/Progress');
const auth = require('../middleware/auth'); // Authentication middleware

// Get user's progress data
router.get('/', auth, async (req, res) => {
    try {
        let progress = await Progress.findOne({ userId: req.user.id });
        
        if (!progress) {
            // Create new progress document if doesn't exist
            progress = new Progress({ userId: req.user.id });
            await progress.save();
        }

        res.json({
            success: true,
            data: progress
        });

    } catch (error) {
        console.error('Get progress error:', error);
        res.status(500).json({ error: 'Failed to retrieve progress data' });
    }
});

// Log weight entry
router.post('/weight', [
    auth,
    body('weight').isFloat({ min: 30, max: 300 }),
    body('date').optional().isISO8601(),
    body('note').optional().isLength({ max: 200 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { weight, date, note } = req.body;

        let progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            progress = new Progress({ userId: req.user.id });
        }

        await progress.addWeightEntry(weight, date ? new Date(date) : new Date(), note);

        res.json({
            success: true,
            message: 'Weight logged successfully',
            data: {
                latestWeight: progress.latestWeight,
                weightTrend: progress.weightTrend
            }
        });

    } catch (error) {
        console.error('Weight logging error:', error);
        res.status(500).json({ error: 'Failed to log weight' });
    }
});

// Get weight statistics
router.get('/weight/stats', auth, async (req, res) => {
    try {
        const { days = 30 } = req.query;
        
        const progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            return res.status(404).json({ error: 'No progress data found' });
        }

        const stats = progress.getWeightStats(parseInt(days));
        
        res.json({
            success: true,
            data: stats
        });

    } catch (error) {
        console.error('Weight stats error:', error);
        res.status(500).json({ error: 'Failed to get weight statistics' });
    }
});

// Log body measurements
router.post('/measurements', [
    auth,
    body('chest').optional().isFloat({ min: 50, max: 200 }),
    body('waist').optional().isFloat({ min: 40, max: 150 }),
    body('hips').optional().isFloat({ min: 50, max: 200 }),
    body('thighs').optional().isFloat({ min: 30, max: 100 }),
    body('arms').optional().isFloat({ min: 15, max: 60 }),
    body('neck').optional().isFloat({ min: 20, max: 60 }),
    body('bodyFatPercentage').optional().isFloat({ min: 3, max: 50 }),
    body('date').optional().isISO8601()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { date, ...measurements } = req.body;

        let progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            progress = new Progress({ userId: req.user.id });
        }

        await progress.addMeasurements(measurements, date ? new Date(date) : new Date());

        res.json({
            success: true,
            message: 'Measurements logged successfully',
            data: {
                latestMeasurements: progress.measurements[progress.measurements.length - 1]
            }
        });

    } catch (error) {
        console.error('Measurements logging error:', error);
        res.status(500).json({ error: 'Failed to log measurements' });
    }
});

// Set or update fitness goal
router.post('/goals', [
    auth,
    body('goal').notEmpty(),
    body('targetValue').isFloat({ min: 0 }),
    body('unit').notEmpty(),
    body('category').isIn(['weight', 'strength', 'endurance', 'flexibility', 'other']),
    body('deadline').optional().isISO8601()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { goal, targetValue, unit, category, deadline } = req.body;

        let progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            progress = new Progress({ userId: req.user.id });
        }

        const newGoal = {
            goal,
            targetValue,
            unit,
            category,
            deadline: deadline ? new Date(deadline) : null
        };

        progress.fitnessGoals.push(newGoal);
        await progress.save();

        res.json({
            success: true,
            message: 'Fitness goal set successfully',
            data: newGoal
        });

    } catch (error) {
        console.error('Goal setting error:', error);
        res.status(500).json({ error: 'Failed to set fitness goal' });
    }
});

// Update goal progress
router.put('/goals/:goalId', [
    auth,
    body('currentValue').isFloat({ min: 0 }),
    body('isCompleted').optional().isBoolean()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { goalId } = req.params;
        const { currentValue, isCompleted } = req.body;

        const progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            return res.status(404).json({ error: 'No progress data found' });
        }

        const goal = progress.fitnessGoals.id(goalId);
        if (!goal) {
            return res.status(404).json({ error: 'Goal not found' });
        }

        goal.currentValue = currentValue;
        if (isCompleted !== undefined) {
            goal.isCompleted = isCompleted;
            if (isCompleted) {
                goal.completedAt = new Date();
            }
        }

        await progress.save();

        res.json({
            success: true,
            message: 'Goal updated successfully',
            data: goal
        });

    } catch (error) {
        console.error('Goal update error:', error);
        res.status(500).json({ error: 'Failed to update goal' });
    }
});

// Generate weekly summary
router.post('/weekly-summary', [
    auth,
    body('weekStartDate').isISO8601(),
    body('averageCalories').optional().isFloat({ min: 0 }),
    body('averageProtein').optional().isFloat({ min: 0 }),
    body('averageCarbs').optional().isFloat({ min: 0 }),
    body('averageFats').optional().isFloat({ min: 0 }),
    body('workoutDays').optional().isInt({ min: 0, max: 7 }),
    body('notes').optional().isLength({ max: 500 })
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { weekStartDate, ...nutritionData } = req.body;

        let progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            progress = new Progress({ userId: req.user.id });
        }

        await progress.generateWeeklySummary(new Date(weekStartDate), nutritionData);

        res.json({
            success: true,
            message: 'Weekly summary generated successfully'
        });

    } catch (error) {
        console.error('Weekly summary error:', error);
        res.status(500).json({ error: 'Failed to generate weekly summary' });
    }
});

// Get progress analytics
router.get('/analytics', auth, async (req, res) => {
    try {
        const { period = '30' } = req.query;
        const days = parseInt(period);

        const progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            return res.status(404).json({ error: 'No progress data found' });
        }

        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);

        // Weight analytics
        const weightStats = progress.getWeightStats(days);

        // Goal analytics
        const totalGoals = progress.fitnessGoals.length;
        const completedGoals = progress.fitnessGoals.filter(goal => goal.isCompleted).length;
        const activeGoals = totalGoals - completedGoals;

        // Recent measurements
        const recentMeasurements = progress.measurements
            .filter(m => new Date(m.date) >= cutoffDate)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 10);

        // Weekly summaries in period
        const weeklySummaries = progress.weeklySummaries
            .filter(w => new Date(w.weekStartDate) >= cutoffDate)
            .sort((a, b) => new Date(b.weekStartDate) - new Date(a.weekStartDate));

        res.json({
            success: true,
            data: {
                period: days,
                weight: weightStats,
                goals: {
                    total: totalGoals,
                    completed: completedGoals,
                    active: activeGoals,
                    completionRate: totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0
                },
                recentMeasurements,
                weeklySummaries,
                totalEntries: {
                    weight: progress.weightEntries.length,
                    measurements: progress.measurements.length,
                    photos: progress.progressPhotos.length
                }
            }
        });

    } catch (error) {
        console.error('Analytics error:', error);
        res.status(500).json({ error: 'Failed to get progress analytics' });
    }
});

// Export progress data
router.get('/export', auth, async (req, res) => {
    try {
        const { format = 'json' } = req.query;

        const progress = await Progress.findOne({ userId: req.user.id });
        if (!progress) {
            return res.status(404).json({ error: 'No progress data found' });
        }

        if (format === 'csv') {
            // Convert weight entries to CSV
            const csvHeader = 'Date,Weight,Note\n';
            const csvData = progress.weightEntries
                .map(entry => `${entry.date.toISOString().split('T')[0]},${entry.weight},"${entry.note || ''}"`)
                .join('\n');

            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', 'attachment; filename="progress-data.csv"');
            res.send(csvHeader + csvData);
        } else {
            // JSON format
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Content-Disposition', 'attachment; filename="progress-data.json"');
            res.json({
                exportDate: new Date().toISOString(),
                userId: req.user.id,
                data: progress
            });
        }

    } catch (error) {
        console.error('Export error:', error);
        res.status(500).json({ error: 'Failed to export progress data' });
    }
});

module.exports = router;
