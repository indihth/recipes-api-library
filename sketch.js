let photo = page.get("photo");
let nameText = page.get("name");
let cuisineText = page.get("cuisine");
let difficultyText = page.get("difficulty");
let ratingText = page.get("rating");
let timeText = page.get("time");
let servingsText = page.get("servings");
let randomButton = page.get("random");
let dessertButton = page.get("dessert");

function showRecipe(data) {
  console.log(data);
  photo.setImage(data.image);
  nameText.setText(data.name);
  cuisineText.setText(data.cuisine);
  difficultyText.setText(data.difficulty);
  ratingText.setText(data.rating);
  timeText.setText(data.prepTimeMinutes + data.cookTimeMinutes + " minutes");
  servingsText.setText(data.servings);
}

function loadRandom() {
  recipes.random(showRecipe);
}

function showRandomDessert(found) {
  console.log(found);
  let index = Math.floor(Math.random() * found.length);
  showRecipe(found[index]);
}

function loadDessert() {
  recipes.byMeal("dessert", showRandomDessert);
}

randomButton.onClick(loadRandom);
dessertButton.onClick(loadDessert);

recipes.get(1, showRecipe);