const url = "https://fakestoreapi.com/products/";
const productContainer = document.getElementById("products");
const status = document.getElementById("status");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");

let allProducts = [];


fetch(url)
  .then(res => res.json())
  .then(data => {
    status.textContent = "";
    allProducts = data;

    populateCategories(data);
    displayProducts(data);
  })
  .catch(() => {
    status.textContent = "Failed to load data";
  });



function displayProducts(data) {
  productContainer.innerHTML = "";

  data.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${product.image}" />
      <h3>${product.title.substring(0, 50)}</h3>
      <p>₹ ${(product.price * 83).toFixed(2)}</p>
      <p>${product.description.substring(0, 60)}...</p>
      <button onclick="viewMore('${product.title}', '${product.description}')">
        View More
      </button>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    productContainer.appendChild(card);
  });
}



function viewMore(title, desc) {
  alert(title + "\n\n" + desc);
}



searchInput.addEventListener("input", () => {
  filterProducts();
});



categorySelect.addEventListener("change", () => {
  filterProducts();
});



sortSelect.addEventListener("change", () => {
  filterProducts();
});


function filterProducts() {
  let filtered = [...allProducts];

  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categorySelect.value;
  const sortValue = sortSelect.value;


  if (searchValue) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(searchValue)
    );
  }

 
  if (categoryValue !== "all") {
    filtered = filtered.filter(p =>
      p.category === categoryValue
    );
  }

  
  if (sortValue === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}



function populateCategories(data) {
  const categories = [...new Set(data.map(p => p.category))];

  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}



function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = allProducts.find(p => p.id === id);
  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to Cart!");
}

