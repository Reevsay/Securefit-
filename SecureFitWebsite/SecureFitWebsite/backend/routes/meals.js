const express = require('express');
const router = express.Router();

// Simple meals route for basic meal management
router.get('/', async (req, res) => {
    try {
        // In a real implementation, this would fetch from a database
        const meals = [
            {
                id: 1,
                name: "Grilled Chicken Salad",
                type: "lunch",
                calories: 350,
                protein: 35,
                carbs: 15,
                fats: 18,
                cookTime: 20,
                difficulty: "easy"
            },
            {
                id: 2,
                name: "Oatmeal with Berries",
                type: "breakfast", 
                calories: 280,
                protein: 12,
                carbs: 45,
                fats: 8,
                cookTime: 10,
                difficulty: "easy"
            }
        ];

        res.json({
            success: true,
            data: meals
        });

    } catch (error) {
        console.error('Get meals error:', error);
        res.status(500).json({ error: 'Failed to get meals' });
    }
});

module.exports = router;
