
const plants = [
  {name:"Mango Tree", price:500, category:"Fruit"},
  {name:"Guava Tree", price:500, category:"Fruit"},
  {name:"Neem Tree", price:300, category:"Medicinal"},
  {name:"Rose Plant", price:200, category:"Flower"},
  {name:"Bamboo", price:400, category:"Timber"},
  {name:"Palm Tree", price:350, category:"Decorative"}
];

const categories = ["All","Fruit","Medicinal","Flower","Timber","Decorative"];

fetch("https://openapi.programming-hero.com/api/categories")
.then(res => res.json())
.then(data => {
  categoryList.innerHTML = "";

  data.data.forEach(cat => {
    const li = document.createElement("li");
    li.innerText = cat.name;

    li.onclick = () => loadPlants(cat.id, li);

    categoryList.appendChild(li);
  });

  // auto load first
  loadPlants(data.data[0].id);
});
let cart = [];
let selectedCategory = "All";

const plantContainer = document.getElementById("plantsContainer");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const categoryList = document.getElementById("categoryList");

/* SHOW CATEGORIES */
categories.forEach(cat => {
  const li = document.createElement("li");
  li.innerText = cat;
  li.onclick = () => {
    selectedCategory = cat;
    
  };
  categoryList.appendChild(li);
});
function loadPlants(id, clickedLi) {

  // active category highlight
  document.querySelectorAll("#categoryList li")
    .forEach(li => li.classList.remove("active"));

  if(clickedLi) clickedLi.classList.add("active");

  // loading text
  plantContainer.innerHTML = "Loading...";

  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then(res => res.json())
    .then(data => {

      plantContainer.innerHTML = "";

      data.data.forEach(p => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
          <img src="${p.image}">
          <h4>${p.name}</h4>
          <p>${p.description?.slice(0,40) || "Healthy plant"}</p>
          <span class="badge">${p.category}</span>
          <p>৳${p.price}</p>
          <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
        `;

        plantContainer.appendChild(div);
      });

    });
}

/* DISPLAY PLANTS */
function displayPlants() {
  plantContainer.innerHTML = "";

  const filtered = selectedCategory === "All"
    ? plants
    : plants.filter(p => p.category === selectedCategory);

  filtered.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img>
      <h4>${p.name}</h4>
      <p>Healthy plant for your garden</p>
      <span class="badge">${p.category}</span>
      <p>৳${p.price}</p>
      <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
    `;

    plantContainer.appendChild(div);
  });
}

/* ADD TO CART */
function addToCart(name, price) {
  cart.push({name, price});
  updateCart();
}

/* UPDATE CART */
function updateCart() {
  cartItems.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    sum += item.price;

    const li = document.createElement("li");
    li.innerText = `${item.name} - ৳${item.price}`;
    cartItems.appendChild(li);
  });

  total.innerText = sum;
}

/* INIT */
displayPlants();
const counters = document.querySelectorAll('.stat-number');
const speed = 200; // The higher the slower

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        // Lower inc to slow and higher to slow
        const inc = target / speed;

        if (count < target) {
            // Add inc to count and output in counter
            counter.innerText = Math.ceil(count + inc);
            // Call function every ms
            setTimeout(updateCount, 1);
        } else {
            counter.innerText = target;
        }
    };

    updateCount();
});
document.getElementById('donateForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get values
    const name = this.querySelector('input[type="text"]').value;
    const trees = document.getElementById('treeSelect').value;
    
    if(trees === "") {
        alert("Please select the number of trees.");
        return;
    }

    // Success message
    alert(`Thank you, ${name}! You've helped plant ${trees} tree(s).`);
    
    // Reset form
    this.reset();
});