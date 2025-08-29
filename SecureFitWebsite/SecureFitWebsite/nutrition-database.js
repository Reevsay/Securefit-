// Comprehensive Nutrition Database

const nutritionDatabase = {
    // Breakfast options
    breakfast: [
        {
            name: "Greek Yogurt with Berries",
            calories: 180,
            protein: 15,
            carbs: 20,
            fats: 6,
            dietTypes: ['balanced', 'vegetarian', 'mediterranean', 'high-protein'],
            allergens: ['dairy'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Greek Yogurt', quantity: 1, category: 'Dairy' },
                { name: 'Mixed Berries', quantity: 0.5, category: 'Fruits' },
                { name: 'Honey', quantity: 0.1, category: 'Pantry' }
            ]
        },
        {
            name: "Avocado Toast with Eggs",
            calories: 320,
            protein: 18,
            carbs: 24,
            fats: 18,
            dietTypes: ['balanced', 'vegetarian', 'mediterranean', 'high-protein'],
            allergens: ['gluten', 'eggs'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Whole Grain Bread', quantity: 2, category: 'Grains' },
                { name: 'Avocado', quantity: 0.5, category: 'Vegetables' },
                { name: 'Eggs', quantity: 2, category: 'Proteins' },
                { name: 'Cherry Tomatoes', quantity: 0.2, category: 'Vegetables' }
            ]
        },
        {
            name: "Vegan Protein Smoothie",
            calories: 250,
            protein: 20,
            carbs: 30,
            fats: 8,
            dietTypes: ['vegan', 'vegetarian', 'high-protein'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Plant Protein Powder', quantity: 1, category: 'Pantry' },
                { name: 'Banana', quantity: 1, category: 'Fruits' },
                { name: 'Almond Milk', quantity: 1, category: 'Dairy' },
                { name: 'Spinach', quantity: 0.5, category: 'Vegetables' },
                { name: 'Chia Seeds', quantity: 0.1, category: 'Pantry' }
            ]
        },
        {
            name: "Keto Bacon and Eggs",
            calories: 400,
            protein: 25,
            carbs: 2,
            fats: 32,
            dietTypes: ['keto', 'low-carb', 'high-protein'],
            allergens: ['eggs'],
            highGlycemic: false,
            highSodium: true,
            highSaturatedFat: true,
            ingredients: [
                { name: 'Bacon', quantity: 3, category: 'Proteins' },
                { name: 'Eggs', quantity: 3, category: 'Proteins' },
                { name: 'Butter', quantity: 0.1, category: 'Dairy' },
                { name: 'Cheese', quantity: 0.2, category: 'Dairy' }
            ]
        },
        {
            name: "Oatmeal with Nuts",
            calories: 280,
            protein: 12,
            carbs: 45,
            fats: 8,
            dietTypes: ['balanced', 'vegetarian', 'vegan'],
            allergens: ['nuts'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Oats', quantity: 0.5, category: 'Grains' },
                { name: 'Almonds', quantity: 0.2, category: 'Proteins' },
                { name: 'Walnuts', quantity: 0.1, category: 'Proteins' },
                { name: 'Cinnamon', quantity: 0.01, category: 'Herbs & Spices' }
            ]
        }
    ],

    // Lunch options
    lunch: [
        {
            name: "Grilled Chicken Salad",
            calories: 350,
            protein: 35,
            carbs: 15,
            fats: 18,
            dietTypes: ['balanced', 'paleo', 'mediterranean', 'high-protein', 'low-carb'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Chicken Breast', quantity: 0.15, category: 'Proteins' },
                { name: 'Mixed Greens', quantity: 2, category: 'Vegetables' },
                { name: 'Cherry Tomatoes', quantity: 0.5, category: 'Vegetables' },
                { name: 'Cucumber', quantity: 0.5, category: 'Vegetables' },
                { name: 'Olive Oil', quantity: 0.05, category: 'Pantry' },
                { name: 'Lemon', quantity: 0.5, category: 'Fruits' }
            ]
        },
        {
            name: "Quinoa Buddha Bowl",
            calories: 420,
            protein: 18,
            carbs: 60,
            fats: 12,
            dietTypes: ['vegan', 'vegetarian', 'balanced', 'mediterranean'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Quinoa', quantity: 0.75, category: 'Grains' },
                { name: 'Chickpeas', quantity: 0.5, category: 'Proteins' },
                { name: 'Sweet Potato', quantity: 0.5, category: 'Vegetables' },
                { name: 'Broccoli', quantity: 1, category: 'Vegetables' },
                { name: 'Tahini', quantity: 0.1, category: 'Pantry' }
            ]
        },
        {
            name: "Salmon and Vegetables",
            calories: 380,
            protein: 32,
            carbs: 20,
            fats: 20,
            dietTypes: ['balanced', 'paleo', 'mediterranean', 'high-protein'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Salmon Fillet', quantity: 0.15, category: 'Proteins' },
                { name: 'Asparagus', quantity: 1, category: 'Vegetables' },
                { name: 'Bell Peppers', quantity: 1, category: 'Vegetables' },
                { name: 'Brown Rice', quantity: 0.5, category: 'Grains' }
            ]
        },
        {
            name: "Turkey and Avocado Wrap",
            calories: 340,
            protein: 28,
            carbs: 25,
            fats: 16,
            dietTypes: ['balanced', 'high-protein'],
            allergens: ['gluten'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Turkey Breast', quantity: 0.1, category: 'Proteins' },
                { name: 'Whole Wheat Tortilla', quantity: 1, category: 'Grains' },
                { name: 'Avocado', quantity: 0.5, category: 'Vegetables' },
                { name: 'Lettuce', quantity: 1, category: 'Vegetables' },
                { name: 'Tomato', quantity: 0.5, category: 'Vegetables' }
            ]
        },
        {
            name: "Lentil Curry",
            calories: 300,
            protein: 18,
            carbs: 45,
            fats: 8,
            dietTypes: ['vegan', 'vegetarian', 'balanced'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Red Lentils', quantity: 0.75, category: 'Proteins' },
                { name: 'Coconut Milk', quantity: 0.2, category: 'Pantry' },
                { name: 'Onion', quantity: 0.5, category: 'Vegetables' },
                { name: 'Curry Powder', quantity: 0.02, category: 'Herbs & Spices' },
                { name: 'Ginger', quantity: 0.02, category: 'Herbs & Spices' }
            ]
        }
    ],

    // Dinner options
    dinner: [
        {
            name: "Lean Beef Stir-fry",
            calories: 380,
            protein: 30,
            carbs: 25,
            fats: 18,
            dietTypes: ['balanced', 'paleo', 'high-protein', 'low-carb'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Lean Beef', quantity: 0.12, category: 'Proteins' },
                { name: 'Broccoli', quantity: 1, category: 'Vegetables' },
                { name: 'Bell Peppers', quantity: 1, category: 'Vegetables' },
                { name: 'Brown Rice', quantity: 0.5, category: 'Grains' },
                { name: 'Soy Sauce', quantity: 0.02, category: 'Pantry' }
            ]
        },
        {
            name: "Baked Cod with Sweet Potato",
            calories: 320,
            protein: 28,
            carbs: 35,
            fats: 8,
            dietTypes: ['balanced', 'paleo', 'mediterranean', 'high-protein'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Cod Fillet', quantity: 0.15, category: 'Proteins' },
                { name: 'Sweet Potato', quantity: 1, category: 'Vegetables' },
                { name: 'Green Beans', quantity: 1, category: 'Vegetables' },
                { name: 'Olive Oil', quantity: 0.02, category: 'Pantry' }
            ]
        },
        {
            name: "Vegetarian Pasta",
            calories: 400,
            protein: 15,
            carbs: 65,
            fats: 12,
            dietTypes: ['vegetarian', 'balanced', 'mediterranean'],
            allergens: ['gluten'],
            highGlycemic: true,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Whole Wheat Pasta', quantity: 0.75, category: 'Grains' },
                { name: 'Marinara Sauce', quantity: 0.5, category: 'Pantry' },
                { name: 'Zucchini', quantity: 1, category: 'Vegetables' },
                { name: 'Parmesan Cheese', quantity: 0.1, category: 'Dairy' }
            ]
        },
        {
            name: "Keto Zucchini Lasagna",
            calories: 350,
            protein: 25,
            carbs: 12,
            fats: 24,
            dietTypes: ['keto', 'low-carb', 'vegetarian'],
            allergens: ['dairy'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: true,
            ingredients: [
                { name: 'Zucchini', quantity: 2, category: 'Vegetables' },
                { name: 'Ricotta Cheese', quantity: 0.3, category: 'Dairy' },
                { name: 'Mozzarella Cheese', quantity: 0.2, category: 'Dairy' },
                { name: 'Ground Turkey', quantity: 0.1, category: 'Proteins' }
            ]
        },
        {
            name: "Tofu Vegetable Curry",
            calories: 280,
            protein: 20,
            carbs: 25,
            fats: 14,
            dietTypes: ['vegan', 'vegetarian', 'balanced'],
            allergens: ['soy'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Firm Tofu', quantity: 0.15, category: 'Proteins' },
                { name: 'Mixed Vegetables', quantity: 2, category: 'Vegetables' },
                { name: 'Coconut Milk', quantity: 0.2, category: 'Pantry' },
                { name: 'Curry Paste', quantity: 0.05, category: 'Pantry' }
            ]
        }
    ],

    // Snack options
    snacks: [
        {
            name: "Apple with Almond Butter",
            calories: 180,
            protein: 6,
            carbs: 22,
            fats: 8,
            dietTypes: ['balanced', 'vegetarian', 'vegan', 'paleo'],
            allergens: ['nuts'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Apple', quantity: 1, category: 'Fruits' },
                { name: 'Almond Butter', quantity: 0.1, category: 'Pantry' }
            ]
        },
        {
            name: "Greek Yogurt with Nuts",
            calories: 150,
            protein: 12,
            carbs: 8,
            fats: 8,
            dietTypes: ['balanced', 'vegetarian', 'high-protein', 'keto'],
            allergens: ['dairy', 'nuts'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Greek Yogurt', quantity: 0.5, category: 'Dairy' },
                { name: 'Mixed Nuts', quantity: 0.1, category: 'Proteins' }
            ]
        },
        {
            name: "Hummus with Vegetables",
            calories: 120,
            protein: 5,
            carbs: 15,
            fats: 6,
            dietTypes: ['vegan', 'vegetarian', 'balanced', 'mediterranean'],
            allergens: [],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Hummus', quantity: 0.15, category: 'Pantry' },
                { name: 'Carrots', quantity: 1, category: 'Vegetables' },
                { name: 'Celery', quantity: 2, category: 'Vegetables' }
            ]
        },
        {
            name: "Protein Balls",
            calories: 140,
            protein: 8,
            carbs: 12,
            fats: 8,
            dietTypes: ['balanced', 'vegetarian', 'high-protein'],
            allergens: ['nuts'],
            highGlycemic: false,
            highSodium: false,
            highSaturatedFat: false,
            ingredients: [
                { name: 'Protein Powder', quantity: 0.5, category: 'Pantry' },
                { name: 'Dates', quantity: 3, category: 'Fruits' },
                { name: 'Almonds', quantity: 0.1, category: 'Proteins' },
                { name: 'Chia Seeds', quantity: 0.05, category: 'Pantry' }
            ]
        },
        {
            name: "Cheese and Crackers",
            calories: 160,
            protein: 8,
            carbs: 12,
            fats: 10,
            dietTypes: ['balanced', 'vegetarian'],
            allergens: ['dairy', 'gluten'],
            highGlycemic: false,
            highSodium: true,
            highSaturatedFat: true,
            ingredients: [
                { name: 'Whole Grain Crackers', quantity: 6, category: 'Grains' },
                { name: 'Cheddar Cheese', quantity: 0.1, category: 'Dairy' }
            ]
        }
    ],

    // Method to get meals by type
    getMealsByType(mealType) {
        return this[mealType] || [];
    },

    // Method to search meals by criteria
    searchMeals(criteria) {
        const allMeals = [...this.breakfast, ...this.lunch, ...this.dinner, ...this.snacks];
        return allMeals.filter(meal => {
            if (criteria.dietType && !meal.dietTypes.includes(criteria.dietType)) return false;
            if (criteria.maxCalories && meal.calories > criteria.maxCalories) return false;
            if (criteria.minProtein && meal.protein < criteria.minProtein) return false;
            if (criteria.excludeAllergens && 
                criteria.excludeAllergens.some(allergen => meal.allergens.includes(allergen))) return false;
            return true;
        });
    },

    // Method to get nutritional summary
    getNutritionalSummary(meals) {
        return meals.reduce((summary, meal) => {
            summary.calories += meal.calories;
            summary.protein += meal.protein;
            summary.carbs += meal.carbs;
            summary.fats += meal.fats;
            return summary;
        }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
    },

    // Food categories for grocery list organization
    foodCategories: {
        'Chicken Breast': 'Proteins',
        'Turkey Breast': 'Proteins',
        'Salmon Fillet': 'Proteins',
        'Cod Fillet': 'Proteins',
        'Lean Beef': 'Proteins',
        'Eggs': 'Proteins',
        'Greek Yogurt': 'Dairy',
        'Cheese': 'Dairy',
        'Milk': 'Dairy',
        'Almond Milk': 'Dairy',
        'Mixed Greens': 'Vegetables',
        'Broccoli': 'Vegetables',
        'Spinach': 'Vegetables',
        'Bell Peppers': 'Vegetables',
        'Tomatoes': 'Vegetables',
        'Avocado': 'Vegetables',
        'Sweet Potato': 'Vegetables',
        'Apple': 'Fruits',
        'Banana': 'Fruits',
        'Berries': 'Fruits',
        'Lemon': 'Fruits',
        'Quinoa': 'Grains',
        'Brown Rice': 'Grains',
        'Oats': 'Grains',
        'Whole Wheat Bread': 'Grains',
        'Olive Oil': 'Pantry',
        'Coconut Oil': 'Pantry',
        'Nuts': 'Pantry',
        'Seeds': 'Pantry',
        'Spices': 'Herbs & Spices',
        'Herbs': 'Herbs & Spices'
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = nutritionDatabase;
}
