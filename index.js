

const recipes=[
    
    {
        id: 1,
        name: "Classic Margherita Pizza",
        image: "./recipeImages/pizza.jpg",
        cuisine: "Italian",
        time: "30 min",
        difficulty: "Easy",
        servings: 4,
        ingredients: [
            "2 cups all-purpose flour",
            "1 tsp active dry yeast",
            "1 cup warm water",
            "2 tbsp olive oil",
            "1 tsp salt",
            "1 cup tomato sauce",
            "8 oz fresh mozzarella",
            "Fresh basil leaves",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Mix flour, yeast, warm water, olive oil, and salt. Knead for 10 minutes until smooth.",
            "Let the dough rise in a warm place for 1 hour until doubled in size.",
            "Preheat oven to 475°F (245°C).",
            "Roll out dough into a circle and place on a pizza stone or baking sheet.",
            "Spread tomato sauce evenly, add torn mozzarella, and season.",
            "Bake for 12-15 minutes until crust is golden and cheese is bubbly.",
            "Top with fresh basil leaves and serve immediately."
        ]
    },
    {
        id: 2,
        name: "Spicy Chicken Tacos",
        image: "./recipeImages/taccos.png",
        cuisine: "Mexican",
        time: "25 min",
        difficulty: "Easy",
        servings: 4,
        ingredients: [
            "1 lb chicken breast, diced",
            "2 tbsp taco seasoning",
            "1 tbsp olive oil",
            "8 soft tortillas",
            "1 cup shredded lettuce",
            "1 cup diced tomatoes",
            "1/2 cup sour cream",
            "1 cup shredded cheddar cheese",
            "1 lime, cut into wedges",
            "Fresh cilantro"
        ],
        instructions: [
            "Heat olive oil in a large skillet over medium-high heat.",
            "Add diced chicken and cook for 5-6 minutes until golden.",
            "Sprinkle taco seasoning and add 1/4 cup water. Stir and cook for 3 minutes.",
            "Warm tortillas in a dry pan or microwave.",
            "Assemble tacos with chicken, lettuce, tomatoes, cheese, and sour cream.",
            "Garnish with cilantro and serve with lime wedges."
        ]
    },
    {
        id: 3,
        name: "Spaghetti Bolognese",
        image: "./recipeImages/spaghetti.jpg",
        cuisine: "Italian",
        time: "1 hr 45 min",
        difficulty: "Medium",
        servings: 4,
        ingredients: [
            "2 tbsp olive oil",
            "1 medium onion, finely chopped",
            "2 carrots, finely diced",
            "2 stalks celery, finely diced",
            "4 cloves garlic, minced",
            "500g (1.1 lbs) ground beef",
            "200g (7 oz) ground pork",
            "1 cup dry red wine",
            "800g (28 oz) crushed tomatoes",
            "2 tbsp tomato paste",
            "1 cup beef broth",
            "1 cup whole milk",
            "2 bay leaves",
            "1 tsp dried oregano",
            "1 tsp dried thyme",
            "Salt and pepper to taste",
            "¼ cup fresh basil, chopped",
            "500g (1.1 lbs) spaghetti pasta",
            "Fresh Parmesan cheese"
        ],
        instructions: [
            "Finely chop onion, carrots, celery, and garlic to make the soffritto base.",
            "Heat olive oil in a large pot or Dutch oven over medium heat. Add onion, carrots, celery. Cook for 5 minutes until soft. Add garlic and cook 1 more minute.",
            "Add ground beef and pork. Break meat with a wooden spoon. Cook for 8-10 minutes until no longer pink and slightly browned.",
            "Pour in red wine. Scrape bottom of pot to lift browned bits. Let wine reduce by half, about 2-3 minutes.",
            "Add crushed tomatoes, tomato paste, beef broth, milk, bay leaves, oregano, thyme, salt, and pepper. Stir well to combine.",
            "Bring to a boil, then reduce heat to LOW. Cover partially and simmer for 1 hour 15 minutes, stirring every 15 minutes.",
            "When sauce has 15 minutes left, cook spaghetti in salted boiling water according to package directions (10-12 minutes).",
            "Remove bay leaves from sauce. Drain pasta, reserving ½ cup pasta water. Add pasta to sauce with fresh basil. Toss to combine. Add pasta water if too thick.",
            "Plate pasta and top with grated Parmesan cheese and fresh parsley."
        ]
    },
    {
        id: 4,
        name: "Classic Cheeseburger",
        image: "./recipeImages/burger.jpg",
        cuisine: "American",
        time: "20 min",
        difficulty: "Easy",
        servings: 4,
        ingredients: [
            "1.5 lbs ground beef (80/20)",
            "Salt and pepper",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion slices",
            "Pickles",
            "Ketchup and mustard",
             "2 tbsp butter"
        ],
        instructions: [
                    "Divide beef into 4 equal portions and shape into patties. Season both sides with salt and pepper.",
                    "Heat a skillet or grill to medium-high heat.",
                    "Cook patties for 4-5 minutes per side for medium doneness.",
                    "Add cheese slices in the last minute of cooking and cover to melt.",
                    "Toast buns with butter until golden.",
                    "Assemble burgers with lettuce, tomato, onion, pickles, and condiments.",
                    "Serve immediately with fries or chips."
        ]
    },
    {
    id: 5,
    name: "Soft Layered Chapati",
    image: "./recipeImages/chapo.jpg",
    cuisine: "East African",
    time: "1 hour",
    difficulty: "Medium",
    servings: 6,
    ingredients: [
        "4 cups whole wheat flour",
        "1 tsp salt",
        "2 tbsp sugar",
        "3 tbsp vegetable oil",
        "1 ½ cups warm water",
        "¼ cup extra oil for brushing",
        "Extra flour for dusting"
    ],
    instructions: [
        "In a large bowl, mix flour, salt, and sugar together.",
        "Add 3 tbsp oil and rub into the flour until it resembles breadcrumbs.",
        "Gradually add warm water and knead for 10-15 minutes until soft and elastic dough forms.",
        "Cover dough with a damp cloth and let it rest for 30 minutes.",
        "Divide dough into 10-12 equal balls.",
        "On a floured surface, roll each ball into a thin circle (about 8 inches wide).",
        "Brush the surface with oil, then make a cut from center to edge and roll into a cone.",
        "Press the cone down to form a spiral, then flatten with palm.",
        "Roll again into a thin circle (about 6 inches wide).",
        "Heat a pan or tawa over medium heat.",
        "Cook chapati for 30 seconds until bubbles appear, then flip.",
        "Brush the cooked side with oil and flip again.",
        "Press with spatula to help it puff up. Cook until golden brown spots appear.",
        "Repeat for both sides until fully cooked."
    ]
},
{
    id: 6,
    name: "Chicken Parmesan",
    image: "./recipeImages/chicken.jpg",
    cuisine: "Italian",
    time: "45 min",
    difficulty: "Medium",
    servings: 4,
    ingredients: [
        "2 large chicken breasts, sliced horizontally",
        "1 cup all-purpose flour",
        "2 large eggs, beaten",
        "1 ½ cups breadcrumbs",
        "½ cup grated Parmesan cheese",
        "1 tsp garlic powder",
        "1 tsp dried oregano",
        "½ tsp salt",
        "½ tsp black pepper",
        "½ cup olive oil for frying",
        "2 cups marinara sauce",
        "2 cups shredded mozzarella cheese",
        "Fresh basil for garnish",
        "Cooked spaghetti for serving"
    ],
    instructions: [
        "Preheat oven to 400°F (200°C).",
        "Slice chicken breasts horizontally to make 4 thin cutlets.",
        "Set up 3 bowls: Bowl 1 with flour. Bowl 2 with beaten eggs. Bowl 3 with breadcrumbs, ¼ cup Parmesan, garlic powder, oregano, salt, and pepper.",
        "Dredge each chicken cutlet in flour, then dip in egg, then coat with breadcrumb mixture.",
        "Heat olive oil in a large skillet over medium-high heat.",
        "Fry chicken for 3-4 minutes per side until golden brown and crispy.",
        "Transfer chicken to a baking dish lined with parchment paper.",
        "Top each cutlet with marinara sauce and mozzarella cheese.",
        "Sprinkle remaining Parmesan cheese on top.",
        "Bake for 15-20 minutes until cheese is melted and bubbly.",
        "Garnish with fresh basil and serve hot over spaghetti."
    ]
},
{
    id: 7,
    name: "Beef Burrito Bowl",
    image: "./recipeImages/buritos.jpg",
    cuisine: "Mexican",
    time: "30 min",
    difficulty: "Easy",
    servings: 4,
    ingredients: [
        "1 lb ground beef",
        "1 packet taco seasoning",
        "⅓ cup water",
        "2 cups cooked white rice",
        "1 can (15 oz) black beans, drained and rinsed",
        "1 cup corn kernels (fresh or canned)",
        "2 cups shredded lettuce",
        "1 cup diced tomatoes",
        "½ cup red onion, diced",
        "1 cup shredded cheddar cheese",
        "½ cup sour cream",
        "½ cup salsa or pico de gallo",
        "1 avocado, sliced",
        "Fresh cilantro for garnish",
        "Lime wedges for serving"
    ],
    instructions: [
        "Heat a large skillet over medium-high heat. Add ground beef and cook for 6-8 minutes, breaking it apart with a spoon, until browned.",
        "Drain excess fat from the skillet.",
        "Add taco seasoning and water to the beef. Stir and simmer for 3-5 minutes until sauce thickens.",
        "Warm the black beans and corn in a small pot or microwave.",
        "Divide cooked rice evenly among 4 bowls as the base.",
        "Top with seasoned ground beef, black beans, and corn.",
        "Add shredded lettuce, diced tomatoes, red onion, and shredded cheese.",
        "Garnish with sour cream, salsa, avocado slices, and fresh cilantro.",
        "Serve with lime wedges on the side."
    ]
},
{
    id: 8,
    name: "Fried Rice",
    image: "./recipeImages/fried rice.jpg",
    cuisine: "Chinese",
    time: "20 min",
    difficulty: "Easy",
    servings: 4,
    ingredients: [
        "3 cups cooked white rice (day old is best)",
        "2 tbsp vegetable oil",
        "2 eggs, beaten",
        "½ cup diced carrots",
        "½ cup frozen peas",
        "3 green onions, chopped",
        "3 cloves garlic, minced",
        "¼ cup soy sauce",
        "1 tbsp oyster sauce (optional)",
        "½ tsp white pepper",
        "½ cup diced cooked chicken or shrimp (optional)",
        "Sesame oil for drizzling"
    ],
    instructions: [
        "Use cold, day-old rice for best results (fresh rice gets mushy).",
        "Heat 1 tbsp oil in a large wok or skillet over high heat.",
        "Add beaten eggs and scramble for 30 seconds until just cooked. Remove and set aside.",
        "Add remaining 1 tbsp oil to the wok. Add carrots and cook for 2 minutes.",
        "Add garlic, peas, and green onions. Stir-fry for 1 minute.",
        "Add rice to the wok. Break up clumps and stir-fry for 3-4 minutes.",
        "Add soy sauce, oyster sauce (if using), and white pepper. Stir to combine.",
        "Add cooked chicken or shrimp if using. Stir-fry for 2 minutes until heated.",
        "Return scrambled eggs to the wok and mix everything together.",
        "Drizzle with sesame oil and serve hot."
    ]
},
{
    id: 9,
    name: "Beef Pilau",
    image: "./recipeImages/pilau.jpg",
    cuisine: "East African",
    time: "1 hour 15 min",
    difficulty: "Medium",
    servings: 6,
    ingredients: [
        "2 cups basmati rice",
        "1.5 lbs beef (cubed)",
        "3 tbsp vegetable oil",
        "2 medium onions (thinly sliced)",
        "4 cloves garlic (minced)",
        "1 tbsp ginger (grated)",
        "2 tomatoes (chopped)",
        "4 cups beef broth",
        "2 tbsp pilau masala spice mix",
        "2 cinnamon sticks",
        "4 cardamom pods",
        "4 cloves",
        "1 tsp cumin seeds",
        "Salt to taste",
        "Fresh cilantro for garnish",
        "Fried onions for topping"
    ],
    instructions: [
        "Wash basmati rice and soak in water for 20 minutes. Drain and set aside.",
        "Heat oil in a large pot over medium heat. Add cinnamon, cardamom, cloves, and cumin seeds. Toast for 30 seconds until fragrant.",
        "Add sliced onions and cook for 8-10 minutes until golden brown and caramelized.",
        "Add garlic and ginger. Cook for 1 minute until fragrant.",
        "Add beef cubes and brown on all sides for 5-7 minutes.",
        "Add pilau masala spice and stir to coat the beef evenly.",
        "Add chopped tomatoes and cook for 3-4 minutes until soft.",
        "Pour in beef broth and bring to a boil. Reduce heat and simmer for 20 minutes until beef is tender.",
        "Season with salt to taste.",
        "Add the soaked and drained rice to the pot. Stir gently to combine.",
        "Cover and cook on LOW heat for 15-20 minutes until rice is tender and liquid is absorbed.",
        "Fluff the rice with a fork and let it rest for 5 minutes.",
        "Garnish with fresh cilantro and fried onions.",
        "Serve hot with kachumbari (East African salsa) or yogurt."
    ]
},
{
    id: 10,
    name: "Classic Mac and Cheese",
    image: "./recipeImages/mac and cheese.jpg",
    cuisine: "American",
    time: "45 min",
    difficulty: "Easy",
    servings: 6,
    ingredients: [
        "1 lb elbow macaroni pasta",
        "½ cup unsalted butter",
        "½ cup all-purpose flour",
        "4 cups whole milk, warmed",
        "2 cups heavy cream",
        "2 cups sharp cheddar cheese, shredded",
        "1 cup Gruyère cheese, shredded",
        "1 cup mozzarella cheese, shredded",
        "1 tsp salt",
        "½ tsp black pepper",
        "½ tsp paprika",
        "¼ tsp cayenne pepper (optional)",
        "1 cup panko breadcrumbs",
        "¼ cup Parmesan cheese, grated",
        "2 tbsp butter, melted (for topping)"
    ],
    instructions: [
        "Preheat oven to 375°F (190°C). Grease a 9x13 inch baking dish.",
        "Cook macaroni in salted boiling water according to package directions until al dente (about 7-8 minutes). Drain and set aside.",
        "In a large pot, melt ½ cup butter over medium heat.",
        "Whisk in flour and cook for 1-2 minutes until golden brown (this is a roux).",
        "Slowly pour in warm milk and heavy cream while whisking constantly to prevent lumps.",
        "Continue whisking for 3-5 minutes until sauce thickens enough to coat the back of a spoon.",
        "Reduce heat to low. Add cheddar, Gruyère, and mozzarella cheeses. Stir until completely melted and smooth.",
        "Season with salt, black pepper, paprika, and cayenne (if using).",
        "Add cooked macaroni to the cheese sauce and stir until well coated.",
        "Pour mixture into the prepared baking dish and spread evenly.",
        "In a small bowl, mix panko breadcrumbs, Parmesan cheese, and 2 tbsp melted butter.",
        "Sprinkle breadcrumb mixture evenly over the mac and cheese.",
        "Bake uncovered for 20-25 minutes until bubbly and golden brown on top.",
        "Let rest for 5 minutes before serving."
    ]
}
]
// ========== STEP 1: SETUP VARIABLES ==========

// Get saved favorites from browser, or start empty
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Which filter is selected? Starts with 'all'
let currentFilter = 'all';

// What is the user searching for? Starts empty
let searchTerm = '';


// ========== STEP 2: GET HTML ELEMENTS ==========

const grid = document.getElementById('recipeGrid');
const noResults = document.getElementById('noResults');
const searchBar = document.getElementById('searchBar');

// Get all filter buttons
const allBtn = document.getElementById('alBtn');
const mexicanBtn = document.getElementById('mexicanBtn');
const asiaBtn = document.getElementById('asiaBtn');
const americanBtn = document.getElementById('americanBtn');
const mediterraneanBtn = document.getElementById('Meditarenian');
const africanBtn = document.getElementById('africanBtn');
const italianBtn = document.getElementById('italianBtn');
const favoriteBtn = document.getElementById('favoriteBtn');


// ========== STEP 3: FUNCTION TO SHOW RECIPES ==========

function showRecipes() {
    
    // Step 3.1: Filter recipes based on search + cuisine filter
    let recipesToShow = [];
    
    for (let i = 0; i < recipes.length; i++) {
        let recipe = recipes[i];
        
        // Check if recipe matches search term
        let nameMatches = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
        let cuisineMatches = recipe.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
        let matchesSearch = nameMatches || cuisineMatches;
        
        // Check if recipe matches filter
        let matchesFilter = false;
        
        if (currentFilter === 'all') {
            matchesFilter = true;
        } else if (currentFilter === 'favorites') {
            matchesFilter = favorites.includes(recipe.id);
        } else {
            matchesFilter = recipe.cuisine === currentFilter;
        }
        
        // If both match, add to our list
        if (matchesSearch && matchesFilter) {
            recipesToShow.push(recipe);
        }
    }
    
    // Step 3.2: Show "no results" message if nothing found
    if (recipesToShow.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return; // Stop here
    }
    
    // Step 3.3: Show the grid and hide "no results"
    grid.style.display = 'grid';
    noResults.style.display = 'none';
    
    // Step 3.4: Build HTML for each recipe
    let html = '';
    
    for (let i = 0; i < recipesToShow.length; i++) {
        let recipe = recipesToShow[i];
        
        // Check if this recipe is favorited
        let isFavorite = favorites.includes(recipe.id);
        let heartIcon = isFavorite ? '❤️' : '🤍';
        
        // Handle missing images - provide a fallback
         let imagePath = recipe.image || '';
        let imageHtml = '';
        
        if (imagePath) {
            imageHtml = `<img src="${imagePath}" alt="${recipe.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
        } else {
            // Fallback if no image exists
            imageHtml = `<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #f0f0f0; color: #999;">No Image</div>`;
        }
        
        // Build the recipe card HTML
        html += `
            <div class="recipe-card" onclick="openRecipe(${recipe.id})">
                <div class="recipe-image">
                ${imageHtml}
                </div>
                <div class="recipe-content">
                    <h3 class="recipe-title">${recipe.name}</h3>
                    <p class="cuisine-tag">${recipe.cuisine}</p>
                    <div class="recipe-meta">
                        <span>⏱️ ${recipe.time}</span>
                        <span>👨‍🍳 ${recipe.difficulty}</span>
                        <span>🍽️ ${recipe.servings} servings</span>
                    </div>
                    <button class="favorite-btn" onclick="toggleFavorite(event, ${recipe.id})">
                        ${heartIcon}
                    </button>
                </div>
            </div>
        `;
    }
    
    // Step 3.5: Insert all HTML into the grid
    grid.innerHTML = html;
}


// ========== STEP 4: SEARCH FUNCTION ==========

function handleSearch() {
    searchTerm = searchBar.value;
    showRecipes();
}

// Listen for typing in search box
searchBar.addEventListener('input', handleSearch);


// ========== STEP 5: FILTER FUNCTIONS ==========

function setFilter(filter) {
    currentFilter = filter;
    showRecipes();
}

// Connect buttons to filters
allBtn.addEventListener('click', () => setFilter('all'));
mexicanBtn.addEventListener('click', () => setFilter('Mexican'));
asiaBtn.addEventListener('click', () => setFilter('Chinese')); // Asia includes Chinese
americanBtn.addEventListener('click', () => setFilter('American'));
mediterraneanBtn.addEventListener('click', () => setFilter('Mediterranean'));
africanBtn.addEventListener('click', () => setFilter('East African'));
italianBtn.addEventListener('click', () => setFilter('Italian'));
favoriteBtn.addEventListener('click', () => setFilter('favorites'));


// ========== STEP 6: FAVORITE FUNCTION ==========

function toggleFavorite(event, recipeId) {
    event.stopPropagation(); // Prevents clicking favorite from opening recipe
    
    if (favorites.includes(recipeId)) {
        // Remove from favorites
        let newFavorites = [];
        for (let i = 0; i < favorites.length; i++) {
            if (favorites[i] !== recipeId) {
                newFavorites.push(favorites[i]);
            }
        }
        favorites = newFavorites;
    } else {
        // Add to favorites
        favorites.push(recipeId);
    }
    
    // Save to browser storage
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Refresh the display
    showRecipes();
}


// ========== STEP 7: INITIAL LOAD ==========
showRecipes();
// ========== STEP 8: MODAL FUNCTIONS ==========

// LINE 1: Get the modal element
const modal = document.getElementById('recipeModal');

// LINE 2: FUNCTION: Open modal and display recipe details
function openRecipe(recipeId) {
    // Step 2.1: Find the recipe by its ID
    let selectedRecipe = null;
    
    for (let i = 0; i < recipes.length; i++) {
        if (recipes[i].id === recipeId) {
            selectedRecipe = recipes[i];
            break;  // Stop searching once found
        }
    }
    
    // Step 2.2: If recipe not found, exit function
    if (!selectedRecipe) return;
    
    // Step 2.3: Set the title
    document.getElementById('modalTitle').textContent = selectedRecipe.name;
    
    // Step 2.4: Set cuisine, time, difficulty, servings
    document.getElementById('modalCuisine').innerHTML = `🌍 ${selectedRecipe.cuisine}`;
    document.getElementById('modalTime').innerHTML = `⏱️ ${selectedRecipe.time}`;
    document.getElementById('modalDifficulty').innerHTML = `👨‍🍳 ${selectedRecipe.difficulty}`;
    document.getElementById('modalServings').innerHTML = `🍽️ ${selectedRecipe.servings} servings`;
    
    // Step 2.5: Build ingredients list as HTML
    let ingredientsHtml = '';
    for (let i = 0; i < selectedRecipe.ingredients.length; i++) {
        ingredientsHtml += `<li>${selectedRecipe.ingredients[i]}</li>`;
    }
    document.getElementById('modalIngredients').innerHTML = ingredientsHtml;
    
    // Step 2.6: Build instructions list as HTML
    let instructionsHtml = '';
    for (let i = 0; i < selectedRecipe.instructions.length; i++) {
        instructionsHtml += `<li>${selectedRecipe.instructions[i]}</li>`;
    }
    document.getElementById('modalInstructions').innerHTML = instructionsHtml;
    
    // Step 2.7: Display the modal
    modal.style.display = 'block';
    
    // Step 2.8: Prevent body from scrolling when modal is open
    document.body.style.overflow = 'hidden';
}

// LINE 3: FUNCTION: Close modal
function closeModal() {
    modal.style.display = 'none';  // Hide modal
    document.body.style.overflow = 'auto';  // Restore scrolling
}

// LINE 4: Close modal when clicking outside the white content box
window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
}