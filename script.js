// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileIcon = document.getElementById('mobile-icon');

mobileMenuBtn?.addEventListener('click', () => {
  if (!mobileMenu) return;
  if (mobileMenu.style.display === 'none' || mobileMenu.style.display === '') {
    mobileMenu.style.display = 'block';
    mobileIcon.classList.remove('fa-bars');
    mobileIcon.classList.add('fa-xmark');
  } else {
    mobileMenu.style.display = 'none';
    mobileIcon.classList.remove('fa-xmark');
    mobileIcon.classList.add('fa-bars');
  }
});

// Tabs logic
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tab = btn.getAttribute('data-tab');
    tabContents.forEach(c => {
      c.classList.remove('active');
      if (c.id === tab + '-tab' || c.id === tab) {
        c.classList.add('active');
      }
    });
  });
});

const RECIPES = [
  {
    name: "Lasagna Bolognese",
    desc: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "img/photo-1574894709920-11b28e7367e3.jpg",
    prep: "30 min",
    cook: "90 min",
    servings: "4 people",
    ratingAvg: "4.9",
    ratingQty: "(478 reviews)",
    ingredients: ["12 lasagna sheets","500g ground beef","400g canned tomatoes","1 onion, diced","2 carrots, diced","500ml béchamel","200g mozzarella","100g parmesan","Fresh basil"],
    instructions: ["Cook ground beef with onion and carrots until browned. Add tomatoes and simmer 30 min.","Boil lasagna sheets.","Layer sauce, pasta and béchamel.","Top with cheeses and bake 45 min."],
    nutrition: {cal: "680 kcal", protein: "42g", carbs: "58g", fat: "28g"},
    tips: ["Make sauce a day ahead","Let rest 10 minutes","Use fresh pasta sheets"]
  },
  {
    name: "Grilled Chicken Bowl",
    desc: "Juicy grilled chicken with fresh salad and rice",
    image: "img/photo-1574894709920-11b28e7367e3.jpg",
    prep: "15 min",
    cook: "20 min",
    servings: "2 people",
    ratingAvg: "4.7",
    ratingQty: "(210 reviews)",
    ingredients: ["300g chicken breast","Mixed greens","Rice","Lemon","Olive oil","Salt & pepper"],
    instructions: ["Marinate chicken.","Grill chicken until cooked.","Serve over rice with salad."],
    nutrition: {cal: "520 kcal", protein: "40g", carbs: "45g", fat: "18g"},
    tips: ["Marinate 1 hour for best flavor","Serve with lemon wedges"]
  },
  {
    name: "Veggie Pasta",
    desc: "Colorful pasta with roasted vegetables and parmesan",
    image: "img/photo-1574894709920-11b28e7367e3.jpg",
    prep: "20 min",
    cook: "25 min",
    servings: "3 people",
    ratingAvg: "4.6",
    ratingQty: "(134 reviews)",
    ingredients: ["Pasta","Zucchini","Bell pepper","Cherry tomatoes","Olive oil","Parmesan"],
    instructions: ["Roast veggies.","Cook pasta.","Toss pasta with veggies and cheese."],
    nutrition: {cal: "470 kcal", protein: "18g", carbs: "60g", fat: "12g"},
    tips: ["Use seasonal veggies","Finish with grated parmesan"]
  }
];

// function to render a recipe into the UI
function renderRecipe(recipe) {
  if (!recipe) return;
  const img = document.getElementById('recipe-image');
  const name = document.getElementById('recipe-name');
  const desc = document.getElementById('recipe-description');
  const prep = document.getElementById('prep-time-display');
  const cook = document.getElementById('cook-time-display');
  const servings = document.getElementById('servings-display');
  const ratingAvg = document.getElementById('rating-average');
  const ratingQty = document.getElementById('rating-quantity');

  img.src = recipe.image;
  name.textContent = recipe.name;
  desc.textContent = recipe.desc;
  prep.textContent = recipe.prep;
  cook.textContent = recipe.cook;
  servings.textContent = recipe.servings;
  ratingAvg.textContent = recipe.ratingAvg;
  ratingQty.textContent = recipe.ratingQty;

  // time warning toggle
  const timeWarning = document.getElementById('time-warning');
  const prepNum = parseInt(recipe.prep) || 0;
  if (prepNum > 45 || (recipe.cook && parseInt(recipe.cook) > 60)) {
    timeWarning.classList.remove('d-none');
  } else {
    timeWarning.classList.add('d-none');
  }

  // ingredients
  const ingList = document.getElementById('ingredients-list');
  ingList.innerHTML = "";
  recipe.ingredients.forEach((it, idx) => {
    const li = document.createElement('li');
    li.className = "d-flex align-items-start mb-2";
    li.innerHTML = `<div class="num">${idx+1}</div><div>${it}</div>`;
    ingList.appendChild(li);
  });

  // instructions
  const instList = document.getElementById('instructions-list');
  instList.innerHTML = "";
  recipe.instructions.forEach((step, idx) => {
    const wrap = document.createElement('div');
    wrap.className = "d-flex mb-3";
    wrap.innerHTML = `<div class="stepnum">${idx+1}</div><div>${step}</div>`;
    instList.appendChild(wrap);
  });

  // nutrition
  document.getElementById('calories-value').textContent = recipe.nutrition.cal;
  document.getElementById('protein-value').textContent = recipe.nutrition.protein;
  document.getElementById('carbs-value').textContent = recipe.nutrition.carbs;
  document.getElementById('fat-value').textContent = recipe.nutrition.fat;

  // tips
  const tipsList = document.getElementById('tips-tab');
  // clear then add
  tipsList.innerHTML = "";
  const tipsWrap = document.createElement('div');
  tipsWrap.className = "d-flex flex-column gap-2";
  recipe.tips.forEach(t => {
    const el = document.createElement('div');
    el.className = "tip p-3 rounded-2";
    el.textContent = t;
    tipsWrap.appendChild(el);
  });
  tipsList.appendChild(tipsWrap);
  tabButtons.forEach(b => b.classList.remove('active'));
  document.querySelector('.tab-button[data-tab="ingredients"]')?.classList.add('active');
  tabContents.forEach(c => c.classList.remove('active'));
  document.getElementById('ingredients-tab')?.classList.add('active');
}

// Try another recipe button
document.getElementById('try-another-btn')?.addEventListener('click', () => {
  const index = Math.floor(Math.random() * RECIPES.length);
  renderRecipe(RECIPES[index]);
});

// initial render
renderRecipe(RECIPES[0]);
