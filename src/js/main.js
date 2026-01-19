/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

const categoryStyle ={
  Beef:{
    icon:"fa-drumstick-bite",
    iconbg:"to-rose-500 from-red-400 bg-gradient-to-br",
    cardbg:"to-rose-50 from-red-50 bg-gradient-to-br border-red-200"
  },
  Chicken:{
    icon:"fa-drumstick-bite",
    iconbg:"to-orange-500 from-amber-400",
    cardbg:"to-orange-50 from-amber-50 border-amber-200"
  },
  Dessert:{
    icon:"fa-cake-candles",
    iconbg:"to-rose-500 from-pink-400",
    cardbg:"to-rose-50 from-pink-50 border-pink-200"
  },
  Lamb:{
    icon:"fa-drumstick-bite",
    iconbg:"to-amber-500 from-orange-400",
    cardbg:"to-amber-50 from-orange-50 border-orange-200"
  },
  Miscellaneous:{
    icon:"fa-bowl-rice",
    iconbg:"to-gray-500 from-slate-400",
    cardbg:"to-gray-50 from-slate-50 border-slate-200"
  },
  Pasta:{
    icon:"fa-bowl-food",
    iconbg:"to-amber-500 from-yellow-400",
    cardbg:"to-amber-50 from-yellow-50 border-yellow-200"
  },
  Pork:{
    icon:"fa-bacon",
    iconbg:"to-red-500 from-rose-400",
    cardbg:"to-red-50 from-rose-50 border-rose-200"
  },
  Seafood:{
    icon:"fa-fish",
    iconbg:"to-blue-500 from-cyan-400",
    cardbg:"to-blue-50 from-cyan-50 border-cyan-200"
  },
  Side:{
    icon:"fa-plate-wheat",
    iconbg:"to-emerald-500  from-green-400",
    cardbg:"to-emerald-50 from-green-50 border-green-200"
  },
  Starter:{
    icon:"fa-utensils",
    iconbg:"to-cyan-500 from-teal-400",
    cardbg:"to-cyan-50 from-teal-50 border-teal-200"
  },
  Vegan:{
    icon:"fa-leaf",
    iconbg:"to-green-500 from-emerald-400",
    cardbg:"to-green-50 from-emerald-50 border-emerald-200"
  },
  Vegetarian:{
    icon:"fa-seedling",
    iconbg:"to-green-500 from-lime-400",
    cardbg:"to-green-50 from-lime-50 border-lime-200"
  }
};
const btnArea = document.getElementById("btn-area");
const apiKey = "aei5zCVHJHbjgJ0GP8cVUqDETzTfJ1jkKVafkbfP";
let sections = document.querySelectorAll("section");
let links = document.querySelectorAll(".nav-link");
let productCategoryBtn = document.querySelectorAll(".product-category-btn");
let loader = document.getElementById("loader");
let emptyState = document.getElementById("empty-state")




productCategoryBtn.forEach(btn => {
  btn.addEventListener("click", function () {
    console.log(this.innerText); 
    getProduct(this.innerText)
  });
});



links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    console.log("hiiiiii");

    links.forEach(l => {
      l.classList.remove("bg-emerald-50", "text-emerald-700");
      l.classList.add("text-gray-600", "hover:bg-gray-50");
    });

    
    this.classList.add("bg-emerald-50", "text-emerald-700");
    this.classList.remove("text-gray-600", "hover:bg-gray-50");

    
    sections.forEach(s => s.classList.add("hidden"));

  
    let targets = this.dataset.target.split(","); 
    targets.forEach(id => {
      let section = document.getElementById(id.trim());
      if (section) section.classList.remove("hidden");
    });
  });
});




async function getMeals(meal){
  let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${meal}`);
  let meals = await res.json()
  console.log(meals.results.length)
  document.querySelector("#recipes-count").innerHTML=`Showing ${meals.results.length} recipes`;
  displayMeal(meals.results)
}
getMeals(` `)

function displayMeal(meals){
  let cartoona = ``;
  for (let i= 0; i < meals.length; i++) {
    console.log(meals[i].id)
    cartoona +=`<div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-id="${meals[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meals[i].thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meals[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meals[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meals[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meals[i].instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meals[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meals[i].area}
                  </span>
                </div>
              </div>
            </div>`
  }
  document.getElementById("recipes-grid").innerHTML= cartoona;
}

document.getElementById("search-input").addEventListener("keyup", function () {
  getMeals(this.value);
});


document.getElementById("search-product-btn").addEventListener("click",() =>{
  let searchProductInput=document.getElementById("product-search-input")
  getProduct(searchProductInput.value)
})


document.getElementById("lookup-barcode-btn").addEventListener("click",() =>{
  let barcodeInput=document.getElementById("barcode-input")
  console.log(barcodeInput.value)
  getProductByBarcode(barcodeInput.value)
})

async function getCategories(){
  let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/categories`);
  let categories = await res.json()
  console.log(categories.results)
  displayCategories(categories.results)
}
getCategories()

function displayCategories(categories){
  let filteredArr= categories.slice(0,-2);
  let cartona =``;
  for (let i = 0; i < filteredArr.length; i++) {
    console.log(filteredArr[i].name)
    let style=categoryStyle[filteredArr[i].name];
    cartona += `<div
              class="category-card bg-gradient-to-br  rounded-xl p-3 border ${style.cardbg} hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-index="${i}"
              data-category="${filteredArr[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="${style.iconbg} text-white w-9 h-9 bg-gradient-to-br rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${style.icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${filteredArr[i].name}</h3>
                </div>
              </div>
            </div>`
  }
  document.getElementById("categories-grid").innerHTML=cartona;

  
}

async function getArea(){
  let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/areas`);
  let areas = await res.json()
  displayAreas(areas.results)
}
getArea()

function displayAreas(areas){
  let firstElement={name:"All Cuisines"}
  let finalArrayOfAreas=[firstElement,...areas].slice(0,11);
  let cartona =``;
  for (let i = 0; i < finalArrayOfAreas.length; i++) {
    const element =finalArrayOfAreas[i];
    cartona += `
            <button
              class="px-4 py-2 text-gray-700 rounded-full font-medium text-sm bg-gray-100 whitespace-nowrap hover:bg-gray-200  transition-all"
              data-area="${element.name}"
            >
              ${element.name}
            </button>`
  }
  document.getElementById("btn-area").innerHTML=cartona

  const buttons = btnArea.querySelectorAll("button");
  buttons[0].classList.remove("text-gray-700",
  "bg-gray-100",
  "hover:bg-gray-200"
);
  buttons[0].classList.add("bg-emerald-600",
    "text-white",
    "hover:bg-emerald-700",
    "transition-all"
  );
  console.log(buttons)
}

async function getMealsByCategory(categoryName) {
  let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${categoryName}&page=1&limit=25`);
  let data = await res.json();
  document.querySelector("#recipes-count").innerHTML=`Showing ${data.results.length} recipes`;
  displayMeal(data.results);
}

document.getElementById("categories-grid").addEventListener("click", function (e) {
  let card = e.target.closest(".category-card");
  if (!card) return;

  let index = card.dataset.index;
  let category = card.dataset.category;

  console.log(index, category);
  getMealsByCategory(category);
});

async function getMealsByArea(area) {
  let url = area === "" 
  ? `https://nutriplan-api.vercel.app/api/meals/search`
  : `https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`;
  let res = await fetch(url);
  let data = await res.json();
  console.log(data.results);
  document.querySelector("#recipes-count").innerHTML=`Showing ${data.results.length} recipes`;
  displayMeal(data.results);
}

btnArea.addEventListener("click", function (e) {
  let btn = e.target.closest("button");
  if (!btn) return;
const buttons = btnArea.querySelectorAll("button");
buttons.forEach(b => {
    b.classList.remove(
      "bg-emerald-600",
      "text-white",
      "hover:bg-emerald-700",
      "transition-all"
    );
    b.classList.add(
      "bg-gray-100",
      "hover:bg-gray-200",
      "text-gray-700"
    );
  });

  btn.classList.add(
    "bg-emerald-600",
    "text-white",
    "hover:bg-emerald-700",
    "transition-all"
  );
  btn.classList.remove(
    "hover:bg-gray-200",
      "bg-gray-100",
      "text-gray-700"
  );

  let area = btn.dataset.area === "All Cuisines" ? "" : btn.dataset.area;
  console.log(area);
  getMealsByArea(area);
});

document.getElementById("recipes-grid").addEventListener("click", function (e) {
  let card = e.target.closest(".recipe-card");
  if (!card) return;

  let id = card.dataset.id;

  console.log(id);
  toggleMealView("details",id);
});



function toggleMealView(mode, mealId = null) {
  const sections = {
    details: "meal-details",
    recipes: "all-recipes-section",
    categories: "meal-categories-section",
    search: "search-filters-section"
  };

  Object.values(sections).forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });

  if (mode === "details") {
    document.getElementById(sections.details).classList.remove("hidden");

    if (mealId) {
      getMealDetails(mealId);
    }
  } else {
    document.getElementById(sections.recipes).classList.remove("hidden");
    document.getElementById(sections.categories).classList.remove("hidden");
    document.getElementById(sections.search).classList.remove("hidden");
  }
}


async function getMealDetails(id) {
  let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`);
  let data = await res.json();
  console.log(data);
  displayMealDetails(data.result);
}

async function displayMealDetails(meal){
  const nutrition = await analyzeMealNutrition(meal.ingredients,meal.name);
  console.log(nutrition.data.perServing.calories);
  console.log(nutrition);
  let youtubeUrl = meal.youtube;
  const videoId = youtubeUrl.split("v=")[1]?.split("&")[0];     
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  let cartona = `<div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            onclick="toggleMealView('list')"
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="${meal.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >${meal.tags}</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">${nutrition.data.servings} servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">${nutrition.data.perServing.calories} cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="52772"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div id="meal-ingredients" class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${meal.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${meal.ingredients.map(item => `
          <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
            <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
            <span class="text-gray-700">
              <span class="font-medium text-gray-900">${item.ingredient}</span> ${item.measure}
            </span>
          </div>
        `).join('')}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6 mt-4">
      <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
        Instructions
      </h2>
      <div class="space-y-4">
        ${meal.instructions.map((step, index) => `
          <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
            <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
              ${index + 1}
            </div>
            <p class="text-gray-700 leading-relaxed pt-2">
              ${step}
            </p>
          </div>
        `).join('')}
      </div>
    </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${embedUrl}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutrition.data.perServing.calories} cal</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutrition.data.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <span class="text-gray-700">Saturated Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.data.perServing.saturatedFat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-red-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                  </div>

                  

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Other
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol</span>
                        <span class="font-medium">${nutrition.data.perServing.cholesterol}mg</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${nutrition.data.perServing.sodium}mg</span>
                      </div>
                      
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>`

        document.getElementById("meal-details").innerHTML=cartona;
        
        
        const backBtn =document.getElementById("back-to-meals-btn")
        backBtn.addEventListener("click", function (){
        toggleMealView("list")
        console.log(backBtn)
})

}




function prepareIngredients(ingredientsArray) {
  return ingredientsArray.map(item => 
    `${item.measure} ${item.ingredient}`
  );
}


async function analyzeMealNutrition(meal,name) {
  const ingredients = prepareIngredients(meal);
  console.log(prepareIngredients(meal));
  console.log(meal);
  console.log(ingredients);
  const res= await fetch("https://nutriplan-api.vercel.app/api/nutrition/analyze", {
  method: "POST",
  headers: {
    "x-api-key": apiKey,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
      recipeName: name,
      ingredients: ingredients
    })

});
console.log(JSON.stringify({
      recipeName: meal.name || "Meal",
      ingredients: ingredients
    }));
const data = await res.json();
  console.log(data);
  return data
}






async function getProduct(productCategory){
  loader.classList.remove("hidden");
  emptyState.classList.add("hidden")
  let res = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${productCategory}&page=1&limit=24`);
  let data = await res.json()
  loader.classList.add("hidden");
  console.log(data)
  document.querySelector("#products-count").innerHTML=`Found  ${data.pagination.total} products in snacks`;
  displayProduct(data.results)
}


function displayProduct(products){
  let cartona =``;
  for (let i = 0; i < products.length; i++) {
    const element = products[i];
    
    cartona += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode=${element.barcode}
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${element.image}"
                    alt=${element.name}
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${element.nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${element.novaGroup}"
                  >
                    ${element.novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${element.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${element.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>100g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${element.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${element.nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${element.nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${element.nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${element.nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`
  }

  document.getElementById("products-grid").innerHTML= cartona;
  console.log("hiii")
}

async function getProductByBarcode(barcode){
  loader.classList.remove("hidden");
  let res = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);
  let data = await res.json()
  loader.classList.add("hidden");
  console.log(data)
  document.querySelector("#products-count").innerHTML=`Found product: ${data.result.name}`;
  displayProduct(data.result)
}