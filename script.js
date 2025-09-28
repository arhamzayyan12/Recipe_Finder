// DOM elements
const ingredientsInput = document.getElementById('ingredientsInput');
const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');
const loadingMessage = document.getElementById('loadingMessage');
const errorMessage = document.getElementById('errorMessage');
const resultsContainer = document.getElementById('resultsContainer');
const resultsTitle = document.getElementById('resultsTitle');
const recipesGrid = document.getElementById('recipesGrid');

// API configuration
const API_KEY = 'bb0b4703fb4e4b1abb05edcb1d2b9876';
const API_URL = 'https://api.spoonacular.com/recipes/findByIngredients';

// State management
let isSearching = false;
let currentResults = null;

// Event listeners
searchBtn.addEventListener('click', handleSearch);
clearBtn.addEventListener('click', clearResults);
ingredientsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Search function
async function handleSearch() {
    const ingredients = ingredientsInput.value.trim();
    
    if (!ingredients) {
        showError('Please enter at least one ingredient');
        return;
    }

    if (isSearching) {
        return; // Prevent duplicate API calls
    }

    // Show loading state
    showLoading();
    isSearching = true;
    searchBtn.disabled = true;
    searchBtn.textContent = 'Searching...';

    try {
        // Clean up ingredients (remove extra spaces, handle commas)
        const cleanIngredients = ingredients
            .split(',')
            .map(ingredient => ingredient.trim())
            .filter(ingredient => ingredient.length > 0)
            .join(',');

        // Make API call
        const response = await fetch(
            `${API_URL}?ingredients=${encodeURIComponent(cleanIngredients)}&number=6&apiKey=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const recipes = await response.json();
        
        if (recipes.length === 0) {
            showError('No recipes found with those ingredients. Try different ingredients or check your spelling.');
            return;
        }

        // Display results
        displayRecipes(recipes, cleanIngredients);
        currentResults = recipes;

    } catch (error) {
        console.error('Search error:', error);
        showError('Failed to fetch recipes. Please check your internet connection and try again.');
    } finally {
        // Reset search state
        isSearching = false;
        searchBtn.disabled = false;
        searchBtn.textContent = 'Find Recipes';
        hideLoading();
    }
}

// Display recipes function
function displayRecipes(recipes, searchIngredients) {
    hideError();
    hideLoading();
    
    // Update results title
    const ingredientsList = searchIngredients.split(',').map(ing => ing.trim());
    resultsTitle.textContent = `Found ${recipes.length} recipes using: ${ingredientsList.join(', ')}`;
    
    // Clear previous results
    recipesGrid.innerHTML = '';
    
    // Create recipe cards
    recipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesGrid.appendChild(recipeCard);
    });
    
    // Show results and clear button
    resultsContainer.style.display = 'block';
    clearBtn.style.display = 'inline-block';
    
    // Scroll to results
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Create recipe card function
function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    
    // Create used ingredients list
    const usedIngredients = recipe.usedIngredients || [];
    const missedIngredients = recipe.missedIngredients || [];
    
    const usedIngredientsHtml = usedIngredients
        .slice(0, 3) // Show max 3 used ingredients
        .map(ing => `<span class="ingredient-tag">${ing.name}</span>`)
        .join('');
    
    const missedIngredientsHtml = missedIngredients
        .slice(0, 2) // Show max 2 missed ingredients
        .map(ing => `<span class="ingredient-tag missed">${ing.name}</span>`)
        .join('');
    
    // Create recipe URL (Spoonacular recipe page)
    const recipeUrl = `https://spoonacular.com/recipes/${recipe.title.replace(/\s+/g, '-').toLowerCase()}-${recipe.id}`;
    
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image" onerror="this.src='https://via.placeholder.com/300x200?text=Recipe+Image'">
        <div class="recipe-content">
            <h3 class="recipe-title">${recipe.title}</h3>
            
            ${usedIngredients.length > 0 ? `
                <div class="ingredients-section">
                    <h4>Using your ingredients:</h4>
                    <div class="ingredients-list">
                        ${usedIngredientsHtml}
                        ${usedIngredients.length > 3 ? `<span class="ingredient-tag">+${usedIngredients.length - 3} more</span>` : ''}
                    </div>
                </div>
            ` : ''}
            
            ${missedIngredients.length > 0 ? `
                <div class="ingredients-section">
                    <h4>You'll also need:</h4>
                    <div class="ingredients-list">
                        ${missedIngredientsHtml}
                        ${missedIngredients.length > 2 ? `<span class="ingredient-tag missed">+${missedIngredients.length - 2} more</span>` : ''}
                    </div>
                </div>
            ` : ''}
            
            <a href="${recipeUrl}" target="_blank" class="recipe-link">
                View Full Recipe →
            </a>
        </div>
    `;
    
    return card;
}

// Clear results function
function clearResults() {
    resultsContainer.style.display = 'none';
    clearBtn.style.display = 'none';
    ingredientsInput.value = '';
    currentResults = null;
    hideError();
    
    // Focus back on input
    ingredientsInput.focus();
}

// Utility functions for showing/hiding UI states
function showLoading() {
    loadingMessage.style.display = 'block';
    hideError();
    hideResults();
}

function hideLoading() {
    loadingMessage.style.display = 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    hideLoading();
    hideResults();
}

function hideError() {
    errorMessage.style.display = 'none';
}

function hideResults() {
    resultsContainer.style.display = 'none';
    clearBtn.style.display = 'none';
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    ingredientsInput.focus();
    console.log('Recipe Finder App initialized');
});