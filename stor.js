var products = [
  {
    id: 1,
    name: "Oxford shirt",
    category: "shirts",
    price: 59,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReC7AIIqP5ojo_QRi215Op_2XBC15Ko1W4LBs1_PjGZpu_XSPLs_aWIog&s=10"
  },
  {
    id: 2,
    name: "Linen button-up",
    category: "shirts",
    price: 64,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Wrap dress",
    category: "dresses",
    price: 98,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_Poc0_O0GHe79IJoaKDC4aPKrZ8T8QzxQvLxP_92eKg&s=10"
  },
  {
    id: 4,
    name: "Summer midi dress",
    category: "dresses",
    price: 89,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgweAvTaulsle56S1VnZcVegxsg4bcjMlQ39yG08V_GA&s=10"
  },
  {
    id: 5,
    name: "Denim jacket",
    category: "jackets",
    price: 120,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Wool overcoat",
    category: "jackets",
    price: 215,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZmKilrEx3lFoSDH9_SIMTTnAIL8QQqrvBvTyCuxwlGA&s=10"
  },
  {
    id: 7,
    name: "Leather tote bag",
    category: "accessories",
    price: 145,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_tJS-cShnE6d-UtURvCIkUU3tw_g83SFYJGn1C-bfOg&s=10"
  },
  {
    id: 8,
    name: "Classic wristwatch",
    category: "accessories",
    price: 110,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROgleOZxjjVRaOGC3xce7IxAo09oaRfvMskdA_1POxVA&s=10"
  }
];

var categoryNames = {
  shirts: "Shirts",
  dresses: "Dresses",
  jackets: "Jackets",
  accessories: "Accessories"
};

var cart = [];

var productGrid = document.getElementById("productGrid");
var cartCount = document.getElementById("cartCount");
var cartButton = document.getElementById("cartButton");
var menuToggle = document.getElementById("menuToggle");
var nav = document.getElementById("nav");
var filterButtons = document.querySelectorAll(".filter-btn");
var categoryCards = document.querySelectorAll(".category-card");
var navLinks = document.querySelectorAll(".nav a");

function showProducts(category) {
  var html = "";

  for (var i = 0; i < products.length; i++) {
    var product = products[i];

    if (category === "all" || product.category === category) {
      html += '<article class="product-card">';
      html += '<div class="product-image">';
      html += '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">';
      html += '</div>';
      html += '<div class="product-info">';
      html += '<div class="product-row">';
      html += '<h3 class="product-name">' + product.name + '</h3>';
      html += '<span class="product-price">$' + product.price.toFixed(2) + '</span>';
      html += '</div>';
      html += '<p class="product-category">' + categoryNames[product.category] + '</p>';
      html += '<button class="add-btn" data-id="' + product.id + '">Add to cart</button>';
      html += '</div>';
      html += '</article>';
    }
  }

  productGrid.innerHTML = html;

  var images = productGrid.querySelectorAll("img");
  for (var j = 0; j < images.length; j++) {
    images[j].onerror = function () {
      this.style.display = "none";
    };
  }
}

function setActiveFilter(category) {
  for (var i = 0; i < filterButtons.length; i++) {
    var isActive = filterButtons[i].dataset.category === category;
    filterButtons[i].classList.toggle("active", isActive);
  }
}

function updateCartCount() {
  cartCount.textContent = cart.length;
}

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    var category = this.dataset.category;
    showProducts(category);
    setActiveFilter(category);
  });
}

for (var j = 0; j < categoryCards.length; j++) {
  categoryCards[j].addEventListener("click", function () {
    var category = this.dataset.category;
    showProducts(category);
    setActiveFilter(category);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
}

productGrid.addEventListener("click", function (event) {
  var button = event.target.closest(".add-btn");

  if (!button) {
    return;
  }

  cart.push(Number(button.dataset.id));
  updateCartCount();

  button.textContent = "Added";
  setTimeout(function () {
    button.textContent = "Add to cart";
  }, 1000);
});

cartButton.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty.");
  } else {
    alert("You have " + cart.length + " item(s) in your cart.");
  }
});

menuToggle.addEventListener("click", function () {
  var isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

for (var k = 0; k < navLinks.length; k++) {
  navLinks[k].addEventListener("click", function () {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
}

showProducts("all");