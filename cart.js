function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}


function displayCart() {

    const cart = getCart();

    const container = document.getElementById("cartContainer");

    const totalElement = document.getElementById("total");

    container.innerHTML = "";

    let total = 0;


    if (cart.length === 0) {

        container.innerHTML =
            "<h3>Your cart is empty.</h3>";

        totalElement.innerText = "0";

        return;
    }


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>

                <h3>${item.name}</h3>

                <p>₹${item.price} × ${item.quantity}</p>

            </div>

            <div class="quantity">

                <button onclick="decrease(${index})">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="increase(${index})">
                    +
                </button>

            </div>

            <h3>₹${itemTotal}</h3>

            <button
                class="delete-btn"
                onclick="removeItem(${index})">
                Remove
            </button>

        `;

        container.appendChild(div);

    });


    totalElement.innerText = total;

}


function increase(index) {

    let cart = getCart();

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();

}


function decrease(index) {

    let cart = getCart();

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();

}


function removeItem(index) {

    let cart = getCart();

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();

}


async function placeOrder() {

    const cart = getCart();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }


    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    const response = await fetch("/api/orders", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            items: cart,
            total: total
        })

    });


    const data = await response.json();


    if (response.ok) {

        localStorage.removeItem("cart");

        alert(
            `Order placed successfully!\nYour Token: ${data.order.token}`
        );

        window.location.href = "orders.html";

    } else {

        alert(data.message);

    }

}


displayCart();