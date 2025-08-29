// Enhanced Diet Calculator JavaScript

class DietCalculator {
    constructor() {
        this.currentStep = 0;
        this.userProfile = {};
        this.nutritionPlan = {};
        this.progressData = this.loadProgressData();
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Weight logging form
        document.getElementById('weight-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleWeightLog();
        });

        // Set default date to today
        const dateInput = document.getElementById('log-date');
        if (dateInput) {
            dateInput.value = new Date().toISOString().split('T')[0];
        }
    }

    // BMR Calculation using Mifflin-St Jeor Equation
    calculateBMR(weight, height, age, gender) {
        if (gender === 'male') {
            return 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            return 10 * weight + 6.25 * height - 5 * age - 161;
        }
    }

    // TDEE Calculation
    calculateTDEE(bmr, activityLevel) {
        const activityMultipliers = {
            'sedentary': 1.2,
            'lightly-active': 1.375,
            'moderately-active': 1.55,
            'very-active': 1.725,
            'extremely-active': 1.9
        };
        return bmr * activityMultipliers[activityLevel];
    }

    // Goal-based calorie adjustment
    adjustCaloriesForGoal(tdee, goal) {
        const adjustments = {
            'lose': -500,        // 0.5kg per week
            'maintain': 0,
            'gain': 500,         // 0.5kg per week
            'muscle': 300        // Slight surplus for muscle gain
        };
        return tdee + adjustments[goal];
    }

    // Macro distribution based on diet type and goal
    getMacroDistribution(dietType, goal) {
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

        // Adjust for muscle building goal
        if (goal === 'muscle') {
            let macros = { ...distributions[dietType] };
            macros.protein = Math.min(macros.protein + 10, 40);
            macros.carbs = Math.max(macros.carbs - 5, 20);
            macros.fats = 100 - macros.protein - macros.carbs;
            return macros;
        }

        return distributions[dietType] || distributions['balanced'];
    }

    // Calculate macro grams from percentages
    calculateMacroGrams(calories, distribution) {
        return {
            protein: Math.round((calories * distribution.protein / 100) / 4),
            carbs: Math.round((calories * distribution.carbs / 100) / 4),
            fats: Math.round((calories * distribution.fats / 100) / 9)
        };
    }

    // Generate weekly meal plan
    generateMealPlan(calories, macros, dietType, allergies, conditions) {
        const mealPlan = {};
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        
        days.forEach(day => {
            mealPlan[day] = this.generateDayMeals(calories, macros, dietType, allergies, conditions);
        });

        return mealPlan;
    }

    // Generate meals for a single day
    generateDayMeals(calories, macros, dietType, allergies, conditions) {
        const meals = {
            breakfast: this.getMealSuggestions('breakfast', calories * 0.25, dietType, allergies, conditions),
            lunch: this.getMealSuggestions('lunch', calories * 0.35, dietType, allergies, conditions),
            dinner: this.getMealSuggestions('dinner', calories * 0.3, dietType, allergies, conditions),
            snacks: this.getMealSuggestions('snacks', calories * 0.1, dietType, allergies, conditions)
        };

        return meals;
    }

    // Get meal suggestions based on dietary restrictions
    getMealSuggestions(mealType, targetCalories, dietType, allergies, conditions) {
        const mealDatabase = nutritionDatabase.getMealsByType(mealType);
        let suitableMeals = mealDatabase.filter(meal => {
            // Filter by diet type
            if (!meal.dietTypes.includes(dietType)) return false;
            
            // Filter by allergies
            if (allergies.some(allergy => meal.allergens.includes(allergy))) return false;
            
            // Filter by medical conditions
            if (conditions.includes('diabetes') && meal.highGlycemic) return false;
            if (conditions.includes('hypertension') && meal.highSodium) return false;
            if (conditions.includes('heart-disease') && meal.highSaturatedFat) return false;
            
            return true;
        });

        // Select meals that best match target calories
        suitableMeals.sort((a, b) => 
            Math.abs(a.calories - targetCalories) - Math.abs(b.calories - targetCalories)
        );

        return suitableMeals.slice(0, 3); // Return top 3 options
    }

    // Generate grocery list from meal plan
    generateGroceryList(mealPlan) {
        const groceryList = {};
        const categories = ['Proteins', 'Vegetables', 'Fruits', 'Grains', 'Dairy', 'Pantry', 'Herbs & Spices'];
        
        categories.forEach(category => {
            groceryList[category] = {};
        });

        // Aggregate ingredients from all meals
        Object.values(mealPlan).forEach(dayMeals => {
            Object.values(dayMeals).forEach(mealOptions => {
                mealOptions.forEach(meal => {
                    meal.ingredients.forEach(ingredient => {
                        const category = ingredient.category || 'Pantry';
                        if (!groceryList[category][ingredient.name]) {
                            groceryList[category][ingredient.name] = 0;
                        }
                        groceryList[category][ingredient.name] += ingredient.quantity;
                    });
                });
            });
        });

        return groceryList;
    }

    // Main calculation function
    calculateNutritionPlan() {
        console.log('Starting nutrition plan calculation...');
        const formData = this.collectFormData();
        console.log('Collected form data:', formData);
        
        if (!this.validateFormData(formData)) {
            console.log('Form validation failed');
            return;
        }

        this.userProfile = formData;
        console.log('User profile set:', this.userProfile);

        // Calculate BMR and TDEE
        const bmr = this.calculateBMR(
            formData.weight, 
            formData.height, 
            formData.age, 
            formData.gender
        );

        const tdee = this.calculateTDEE(bmr, formData.activityLevel);
        const targetCalories = this.adjustCaloriesForGoal(tdee, formData.goal);

        // Calculate macros
        const macroDistribution = this.getMacroDistribution(formData.dietType, formData.goal);
        const macroGrams = this.calculateMacroGrams(targetCalories, macroDistribution);

        // Generate meal plan
        const mealPlan = this.generateMealPlan(
            targetCalories, 
            macroGrams, 
            formData.dietType, 
            formData.allergies, 
            formData.conditions
        );

        // Generate grocery list
        const groceryList = this.generateGroceryList(mealPlan);

        this.nutritionPlan = {
            bmr: Math.round(bmr),
            tdee: Math.round(tdee),
            targetCalories: Math.round(targetCalories),
            macroDistribution,
            macroGrams,
            mealPlan,
            groceryList
        };

        this.displayResults();
    }

    // Collect form data
    collectFormData() {
        const allergies = Array.from(document.querySelectorAll('input[value]:checked'))
            .filter(cb => ['nuts', 'dairy', 'gluten', 'shellfish', 'eggs', 'soy'].includes(cb.value))
            .map(cb => cb.value);

        const conditions = Array.from(document.querySelectorAll('input[value]:checked'))
            .filter(cb => ['diabetes', 'hypertension', 'heart-disease', 'thyroid'].includes(cb.value))
            .map(cb => cb.value);

        return {
            age: parseInt(document.getElementById('age').value),
            gender: document.getElementById('gender').value,
            height: parseFloat(document.getElementById('height').value),
            weight: parseFloat(document.getElementById('weight').value),
            activityLevel: document.getElementById('activity-level').value,
            goal: document.getElementById('goal').value,
            dietType: document.getElementById('diet-type').value,
            allergies,
            conditions
        };
    }

    // Validate form data
    validateFormData(data) {
        console.log('Validating form data:', data);
        const required = ['age', 'gender', 'height', 'weight', 'activityLevel', 'goal', 'dietType'];
        for (let field of required) {
            if (!data[field]) {
                console.error(`Missing field: ${field}`);
                this.showAlert(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'error');
                return false;
            }
        }
        console.log('Form data is valid');
        return true;
    }

    // Display calculation results
    displayResults() {
        // Update BMR/TDEE values
        document.getElementById('bmr-value').textContent = this.nutritionPlan.bmr;
        document.getElementById('tdee-value').textContent = this.nutritionPlan.tdee;
        document.getElementById('target-calories').textContent = this.nutritionPlan.targetCalories;

        // Update macro information
        document.getElementById('protein-grams').textContent = this.nutritionPlan.macroGrams.protein;
        document.getElementById('protein-percent').textContent = this.nutritionPlan.macroDistribution.protein;
        document.getElementById('carbs-grams').textContent = this.nutritionPlan.macroGrams.carbs;
        document.getElementById('carbs-percent').textContent = this.nutritionPlan.macroDistribution.carbs;
        document.getElementById('fats-grams').textContent = this.nutritionPlan.macroGrams.fats;
        document.getElementById('fats-percent').textContent = this.nutritionPlan.macroDistribution.fats;

        // Create macro chart
        this.createMacroChart();

        // Display meal plan
        this.displayMealPlan();

        // Display grocery list
        this.displayGroceryList();

        // Update progress chart
        this.updateProgressChart();
    }

    // Create macro distribution chart
    createMacroChart() {
        const ctx = document.getElementById('macroChart').getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Protein', 'Carbs', 'Fats'],
                datasets: [{
                    data: [
                        this.nutritionPlan.macroDistribution.protein,
                        this.nutritionPlan.macroDistribution.carbs,
                        this.nutritionPlan.macroDistribution.fats
                    ],
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Display meal plan
    displayMealPlan() {
        const container = document.getElementById('meal-plan-container');
        container.innerHTML = '';

        Object.entries(this.nutritionPlan.mealPlan).forEach(([day, meals]) => {
            const dayDiv = document.createElement('div');
            dayDiv.className = 'day-plan';
            
            dayDiv.innerHTML = `
                <div class="day-name">${day}</div>
                ${Object.entries(meals).map(([mealType, mealOptions]) => `
                    <div class="meal">
                        <div class="meal-type">${mealType.charAt(0).toUpperCase() + mealType.slice(1)}</div>
                        ${mealOptions.slice(0, 1).map(meal => `
                            <div class="meal-item">
                                ${meal.name}
                                <div class="calories">${meal.calories} cal</div>
                            </div>
                        `).join('')}
                    </div>
                `).join('')}
            `;
            
            container.appendChild(dayDiv);
        });
    }

    // Display grocery list
    displayGroceryList() {
        const container = document.getElementById('grocery-list');
        container.innerHTML = '';

        Object.entries(this.nutritionPlan.groceryList).forEach(([category, items]) => {
            if (Object.keys(items).length === 0) return;

            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'grocery-category';
            
            categoryDiv.innerHTML = `
                <div class="category-title">${category}</div>
                ${Object.entries(items).map(([item, quantity]) => `
                    <div class="grocery-item">
                        <span class="item-name">${item}</span>
                        <span class="item-quantity">${this.formatQuantity(quantity)}</span>
                    </div>
                `).join('')}
            `;
            
            container.appendChild(categoryDiv);
        });
    }

    // Format quantity for grocery list
    formatQuantity(quantity) {
        if (quantity < 1) {
            return `${Math.round(quantity * 100)}g`;
        } else if (quantity >= 10) {
            return `${Math.round(quantity)}`;
        } else {
            return `${quantity.toFixed(1)}`;
        }
    }

    // Progress tracking functions
    loadProgressData() {
        const stored = localStorage.getItem('securefit-progress');
        return stored ? JSON.parse(stored) : {
            weightEntries: [],
            goals: {}
        };
    }

    saveProgressData() {
        localStorage.setItem('securefit-progress', JSON.stringify(this.progressData));
    }

    handleWeightLog() {
        const weight = parseFloat(document.getElementById('new-weight').value);
        const date = document.getElementById('log-date').value;

        if (!weight || !date) {
            this.showAlert('Please enter both weight and date', 'error');
            return;
        }

        this.progressData.weightEntries.push({
            weight,
            date,
            timestamp: new Date().getTime()
        });

        // Sort by date
        this.progressData.weightEntries.sort((a, b) => new Date(a.date) - new Date(b.date));

        this.saveProgressData();
        this.updateProgressChart();
        this.closeModal();
        this.showAlert('Weight logged successfully!', 'success');
    }

    updateProgressChart() {
        const ctx = document.getElementById('progressChart');
        if (!ctx) return;

        const entries = this.progressData.weightEntries.slice(-30); // Last 30 entries
        
        if (entries.length === 0) {
            ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
            return;
        }

        new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: entries.map(entry => entry.date),
                datasets: [{
                    label: 'Weight (kg)',
                    data: entries.map(entry => entry.weight),
                    borderColor: '#165b33',
                    backgroundColor: 'rgba(22, 91, 51, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Weight (kg)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Date'
                        }
                    }
                }
            }
        });
    }

    // Utility functions
    showAlert(message, type) {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type}`;
        alertDiv.textContent = message;
        
        const container = document.querySelector('.calculator-container');
        container.insertBefore(alertDiv, container.firstChild);
        
        setTimeout(() => alertDiv.remove(), 5000);
    }

    savePlan() {
        const planData = {
            userProfile: this.userProfile,
            nutritionPlan: this.nutritionPlan,
            createdAt: new Date().toISOString()
        };
        
        localStorage.setItem('securefit-nutrition-plan', JSON.stringify(planData));
        this.showAlert('Nutrition plan saved successfully!', 'success');
    }

    downloadPlan() {
        const planText = this.generatePlanText();
        const blob = new Blob([planText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'SecureFit-Nutrition-Plan.txt';
        a.click();
        
        URL.revokeObjectURL(url);
    }

    generatePlanText() {
        return `
SECUREFIT PERSONALIZED NUTRITION PLAN
=====================================

PERSONAL INFORMATION:
- Age: ${this.userProfile.age} years
- Gender: ${this.userProfile.gender}
- Height: ${this.userProfile.height} cm
- Weight: ${this.userProfile.weight} kg
- Activity Level: ${this.userProfile.activityLevel}
- Goal: ${this.userProfile.goal}
- Diet Type: ${this.userProfile.dietType}

METABOLIC CALCULATIONS:
- BMR: ${this.nutritionPlan.bmr} calories/day
- TDEE: ${this.nutritionPlan.tdee} calories/day
- Target Calories: ${this.nutritionPlan.targetCalories} calories/day

MACRO DISTRIBUTION:
- Protein: ${this.nutritionPlan.macroGrams.protein}g (${this.nutritionPlan.macroDistribution.protein}%)
- Carbohydrates: ${this.nutritionPlan.macroGrams.carbs}g (${this.nutritionPlan.macroDistribution.carbs}%)
- Fats: ${this.nutritionPlan.macroGrams.fats}g (${this.nutritionPlan.macroDistribution.fats}%)

WEEKLY MEAL PLAN:
${Object.entries(this.nutritionPlan.mealPlan).map(([day, meals]) => `
${day.toUpperCase()}:
${Object.entries(meals).map(([mealType, options]) => 
    `  ${mealType.charAt(0).toUpperCase() + mealType.slice(1)}: ${options[0]?.name || 'Custom meal'}`
).join('\n')}
`).join('\n')}

Generated on: ${new Date().toLocaleDateString()}
        `;
    }
}

// Step navigation functions
let currentStep = 0;
let calculator; // Global calculator instance
const totalSteps = 3;

function nextStep() {
    console.log('Next step clicked, current step:', currentStep);
    
    if (currentStep === 1) {
        // Calculate nutrition plan before moving to results
        if (window.calculator) {
            console.log('Calculating nutrition plan...');
            window.calculator.calculateNutritionPlan();
        } else {
            console.error('Calculator not initialized!');
        }
    }
    
    if (currentStep < totalSteps - 1) {
        document.querySelector('.calculator-section.active').classList.remove('active');
        currentStep++;
        document.querySelectorAll('.calculator-section')[currentStep].classList.add('active');
        console.log('Moved to step:', currentStep);
    }
}

function prevStep() {
    if (currentStep > 0) {
        document.querySelector('.calculator-section.active').classList.remove('active');
        currentStep--;
        document.querySelectorAll('.calculator-section')[currentStep].classList.add('active');
    }
}

// Modal functions
function logWeight() {
    document.getElementById('weight-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('weight-modal').style.display = 'none';
}

function viewProgress() {
    if (window.calculator) {
        window.calculator.updateProgressChart();
    }
    document.querySelector('.progress-section').scrollIntoView({ behavior: 'smooth' });
}

function downloadPlan() {
    if (window.calculator) {
        window.calculator.downloadPlan();
    }
}

function savePlan() {
    if (window.calculator) {
        window.calculator.savePlan();
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('weight-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Initialize calculator when page loads
window.calculator; // Global calculator instance
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing calculator...');
    window.calculator = new DietCalculator();
    console.log('Calculator initialized:', window.calculator);
});
