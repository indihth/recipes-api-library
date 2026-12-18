/**
 * Helper for the recipe lesson. Uses fetch and addEventListener inside this file only.
 */
(function () {
  function partFromElement(el) {
    return {
      setText: function (words) {
        el.textContent = words;
      },
      setImage: function (address) {
        el.src = address;
      },
      onClick: function (functionName) {
        el.addEventListener("click", functionName);
      },
    };
  }

  window.page = {
    get: function (id) {
      var el = document.getElementById(id);
      if (!el) {
        throw new Error('No part on the page has id "' + id + '"');
      }
      return partFromElement(el);
    },
  };

  window.recipes = {
    get: function (number, functionName) {
      fetch("https://dummyjson.com/recipes/" + number)
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          functionName(data);
        });
    },
    random: function (functionName) {
      var id = Math.floor(Math.random() * 50) + 1;
      recipes.get(id, functionName);
    },
    byMeal: function (meal, functionName) {
      fetch(
        "https://dummyjson.com/recipes/meal-type/" + encodeURIComponent(meal)
      )
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          functionName(data.recipes);
        });
    },
  };
})();