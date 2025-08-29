const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');

// Enhanced nutrition calculation endpoint
router.post('/calculate-plan', [
    body('age').isInt({ min: 16, max: 100 }),
    body('gender').isIn(['male', 'female']),
    body('height').isFloat({ min: 120, max: 250 }),
    body('weight').isFloat({ min: 30, max: 300 }),
    body('activityLevel').isIn(['sedentary', 'lightly-active', 'moderately-active', 'very-active', 'extremely-active']),
    body('goal').isIn(['lose', 'maintain', 'gain', 'muscle']),
    body('dietType').isIn(['balanced', 'keto', 'paleo', 'vegan', 'vegetarian', 'mediterranean', 'low-carb', 'high-protein'])
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const {
            age, gender, height, weight, activityLevel, goal, dietType,
            allergies = [], conditions = []
        } = req.body;

        // Calculate BMR using Mifflin-St Jeor Equation
        let bmr;
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        // Calculate TDEE
        const activityMultipliers = {
            'sedentary': 1.2,
            'lightly-active': 1.375,
            'moderately-active': 1.55,
            'very-active': 1.725,
            'extremely-active': 1.9
        };
        const tdee = bmr * activityMultipliers[activityLevel];

        // Adjust calories for goal
        const calorieAdjustments = {
            'lose': -500,
            'maintain': 0,
            'gain': 500,
            'muscle': 300
        };
        const targetCalories = tdee + calorieAdjustments[goal];

        // Calculate macro distribution
        const macroDistributions = {
            'balanced': { protein: 25, carbs: 45, fats: 30 },
            'keto': { protein: 25, carbs: 5, fats: 70 },
            'paleo': { protein: 30, carbs: 30, fats: 40 },
            'vegan': { protein: 20, carbs: 55, fats: 25 },
            'vegetarian': { protein: 22, carbs: 50, fats: 28 },
            'mediterranean': { protein: 20, carbs: 45, fats: 35 },
            'low-carb': { protein: 30, carbs: 20, fats: 50 },
            'high-protein': { protein: 35, carbs: 35, fats: 30 }
        };

        let macroDistribution = macroDistributions[dietType] || macroDistributions['balanced'];

        // Adjust for muscle building
        if (goal === 'muscle') {
            macroDistribution.protein = Math.min(macroDistribution.protein + 10, 40);
            macroDistribution.carbs = Math.max(macroDistribution.carbs - 5, 20);
            macroDistribution.fats = 100 - macroDistribution.protein - macroDistribution.carbs;
        }

        // Calculate macro grams
        const macroGrams = {
            protein: Math.round((targetCalories * macroDistribution.protein / 100) / 4),
            carbs: Math.round((targetCalories * macroDistribution.carbs / 100) / 4),
            fats: Math.round((targetCalories * macroDistribution.fats / 100) / 9)
        };

        // Generate meal plan (simplified version)
        const mealPlan = generateWeeklyMealPlan(targetCalories, macroGrams, dietType, allergies, conditions);

        // Generate grocery list
        const groceryList = generateGroceryList(mealPlan);

        res.json({
            success: true,
            data: {
                bmr: Math.round(bmr),
                tdee: Math.round(tdee),
                targetCalories: Math.round(targetCalories),
                macroDistribution,
                macroGrams,
                mealPlan,
                groceryList,
                userProfile: {
                    age, gender, height, weight, activityLevel, goal, dietType, allergies, conditions
                }
            }
        });

    } catch (error) {
        console.error('Nutrition calculation error:', error);
        res.status(500).json({ error: 'Failed to calculate nutrition plan' });
    }
});

// Get meal suggestions based on criteria
router.post('/meal-suggestions', [
    body('mealType').isIn(['breakfast', 'lunch', 'dinner', 'snacks']),
    body('targetCalories').isFloat({ min: 50, max: 1000 }),
    body('dietType').isIn(['balanced', 'keto', 'paleo', 'vegan', 'vegetarian', 'mediterranean', 'low-carb', 'high-protein'])
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { mealType, targetCalories, dietType, allergies = [], conditions = [] } = req.body;

        // Import nutrition database
        const nutritionDatabase = require('../data/nutritionDatabase');
        
        const suggestions = nutritionDatabase.getMealSuggestions(
            mealType, targetCalories, dietType, allergies, conditions
        );

        res.json({
            success: true,
            data: {
                mealType,
                targetCalories,
                suggestions
            }
        });

    } catch (error) {
        console.error('Meal suggestions error:', error);
        res.status(500).json({ error: 'Failed to get meal suggestions' });
    }
});

// Search nutrition database
router.get('/search', async (req, res) => {
    try {
        const { 
            query, 
            mealType, 
            dietType, 
            maxCalories, 
            minProtein,
            excludeAllergens 
        } = req.query;

        const nutritionDatabase = require('../data/nutritionDatabase');
        
        let results = [];
        
        if (mealType) {
            results = nutritionDatabase.getMealsByType(mealType);
        } else {
            // Search all meals
            results = [
                ...nutritionDatabase.breakfast,
                ...nutritionDatabase.lunch,
                ...nutritionDatabase.dinner,
                ...nutritionDatabase.snacks
            ];
        }

        // Apply filters
        if (query) {
            results = results.filter(meal => 
                meal.name.toLowerCase().includes(query.toLowerCase()) ||
                meal.ingredients.some(ing => ing.name.toLowerCase().includes(query.toLowerCase()))
            );
        }

        if (dietType) {
            results = results.filter(meal => meal.dietTypes.includes(dietType));
        }

        if (maxCalories) {
            results = results.filter(meal => meal.calories <= parseInt(maxCalories));
        }

        if (minProtein) {
            results = results.filter(meal => meal.protein >= parseInt(minProtein));
        }

        if (excludeAllergens) {
            const allergens = excludeAllergens.split(',');
            results = results.filter(meal => 
                !allergens.some(allergen => meal.allergens.includes(allergen))
            );
        }

        res.json({
            success: true,
            data: {
                query: {
                    query, mealType, dietType, maxCalories, minProtein, excludeAllergens
                },
                results,
                total: results.length
            }
        });

    } catch (error) {
        console.error('Nutrition search error:', error);
        res.status(500).json({ error: 'Failed to search nutrition database' });
    }
});

// Get detailed nutritional information for a specific food
router.get('/food/:foodId', async (req, res) => {
    try {
        const { foodId } = req.params;
        
        // In a real implementation, this would query a comprehensive food database
        // For now, we'll return mock detailed nutrition data
        
        const detailedNutrition = {
            id: foodId,
            name: "Sample Food Item",
            calories: 250,
            macros: {
                protein: 20,
                carbs: 30,
                fats: 10,
                fiber: 5,
                sugar: 8
            },
            vitamins: {
                vitaminA: 15, // % daily value
                vitaminC: 25,
                vitaminD: 10,
                vitaminE: 8
            },
            minerals: {
                calcium: 20,
                iron: 15,
                magnesium: 12,
                potassium: 18
            },
            servingSize: "100g",
            servingsPerContainer: 1
        };

        res.json({
            success: true,
            data: detailedNutrition
        });

    } catch (error) {
        console.error('Food details error:', error);
        res.status(500).json({ error: 'Failed to get food details' });
    }
});

// Helper function to generate weekly meal plan
function generateWeeklyMealPlan(targetCalories, macroGrams, dietType, allergies, conditions) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const mealPlan = {};

    days.forEach(day => {
        mealPlan[day] = {
            breakfast: [{ name: `${dietType} Breakfast Option`, calories: Math.round(targetCalories * 0.25) }],
            lunch: [{ name: `${dietType} Lunch Option`, calories: Math.round(targetCalories * 0.35) }],
            dinner: [{ name: `${dietType} Dinner Option`, calories: Math.round(targetCalories * 0.3) }],
            snacks: [{ name: `${dietType} Snack Option`, calories: Math.round(targetCalories * 0.1) }]
        };
    });

    return mealPlan;
}

// Helper function to generate grocery list
function generateGroceryList(mealPlan) {
    const categories = ['Proteins', 'Vegetables', 'Fruits', 'Grains', 'Dairy', 'Pantry'];
    const groceryList = {};

    categories.forEach(category => {
        groceryList[category] = {
            'Sample Item 1': '2 lbs',
            'Sample Item 2': '1 package',
            'Sample Item 3': '3 pieces'
        };
    });

    return groceryList;
}

module.exports = router;
