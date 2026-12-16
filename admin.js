async function loadAdminData() {

    const menuResponse =
        await fetch("/api/menu");

    const menu =
        await menuResponse.json();


    const orderResponse =
        await fetch("/api/orders");

    const orders =
        await orderResponse.json();


    document.getElementById("totalOrders")
        .innerText = orders.length;


    const pending =
        orders.filter(
            order =>
                order.status !== "Collected"
        ).length;


    document.getElementById("pendingOrders")
        .innerText = pending;


    const revenue =
        orders.reduce(
            (sum, order) =>
                sum + Number(order.total),
            0
        );


    document.getElementById("revenue")
        .innerText = revenue;


    displayMenu(menu);

    displayOrders(orders);

}


function displayMenu(menu) {

    const container =
        document.getElementById("adminMenu");

    container.innerHTML = "";


    menu.forEach(food => {

        const div =
            document.createElement("div");

        div.className = "admin-item";


        div.innerHTML = `

            <div>

                <strong>
                    ${food.name}
                </strong>

                <p>
                    ₹${food.price} |
                    ${food.category}
                </p>

            </div>


            <div>

                <button
                    onclick="toggleFood(${food.id})">

                    ${
                        food.available
                        ? "Mark Unavailable"
                        : "Mark Available"
                    }

                </button>


                <button
                    class="delete-btn"
                    onclick="deleteFood(${food.id})">

                    Delete

                </button>

            </div>

        `;


        container.appendChild(div);

    });

}


function displayOrders(orders) {

    const container =
        document.getElementById("adminOrders");

    container.innerHTML = "";


    orders.slice().reverse().forEach(order => {

        const div =
            document.createElement("div");

        div.className = "admin-item";


        div.innerHTML = `

            <div>

                <strong>
                    Token #${order.token}
                </strong>

                <p>
                    Total: ₹${order.total}
                </p>

            </div>


            <select
                onchange="updateOrder(
                    ${order.id},
                    this.value
                )">

                <option
                    ${
                        order.status === "Order Placed"
                        ? "selected"
                        : ""
                    }>
                    Order Placed
                </option>


                <option
                    ${
                        order.status === "Preparing"
                        ? "selected"
                        : ""
                    }>
                    Preparing
                </option>


                <option
                    ${
                        order.status === "Ready"
                        ? "selected"
                        : ""
                    }>
                    Ready
                </option>


                <option
                    ${
                        order.status === "Collected"
                        ? "selected"
                        : ""
                    }>
                    Collected
                </option>

            </select>

        `;


        container.appendChild(div);

    });

}


async function addFood() {

    const name =
        document.getElementById("foodName").value;

    const price =
        document.getElementById("foodPrice").value;

    const category =
        document.getElementById("foodCategory").value;


    if (!name || !price) {

        alert("Please enter food name and price.");

        return;

    }


    await fetch("/api/menu", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            price,
            category
        })

    });


    document.getElementById("foodName").value = "";

    document.getElementById("foodPrice").value = "";


    loadAdminData();

}


async function deleteFood(id) {

    await fetch(`/api/menu/${id}`, {

        method: "DELETE"

    });


    loadAdminData();

}


async function toggleFood(id) {

    await fetch(`/api/menu/${id}`, {

        method: "PUT"

    });


    loadAdminData();

}


async function updateOrder(id, status) {

    await fetch(`/api/orders/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            status
        })

    });


    loadAdminData();

}


loadAdminData();