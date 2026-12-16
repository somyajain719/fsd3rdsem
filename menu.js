let allFoods = [];

async function loadMenu() {

    const response = await fetch("/api/menu");

    allFoods = await response.json();

    displayMenu(allFoods);
}


function displayMenu(foods) {

    const container = document.getElementById("menuContainer");

    container.innerHTML = "";

    foods.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `

            <div class="food-image">
    <img src="${food.image}" alt="${food.name}">
</div>
            <h3>${food.name}</h3>

            <p class="category">
                ${food.category}
            </p>

            <h3>₹${food.price}</h3>

            ${
                food.available

                ?

                `<button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>`

                :

                `<button disabled>
                    Not Available
                </button>`
            }

        `;

        container.appendChild(card);

    });
}


function addToCart(id) {

    const food = allFoods.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${food.name} added to cart!`);
}


document.getElementById("search").addEventListener("input", function () {

    const searchText = this.value.toLowerCase();

    const filtered = allFoods.filter(food =>
        food.name.toLowerCase().includes(searchText)
    );

    displayMenu(filtered);

});


loadMenu();