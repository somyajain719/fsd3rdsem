async function loadOrders() {

    const response =
        await fetch("/api/orders");

    const orders =
        await response.json();

    const container =
        document.getElementById("ordersContainer");

    container.innerHTML = "";


    if (orders.length === 0) {

        container.innerHTML =
            "<h3>No orders yet.</h3>";

        return;
    }


    orders.slice().reverse().forEach(order => {

        const div =
            document.createElement("div");

        div.className = "order-card";


        div.innerHTML = `

            <h2>
                Token #${order.token}
            </h2>

            <p>
                Order ID: ${order.id}
            </p>

            <p>
                Total: ₹${order.total}
            </p>

            <div class="status">
                ${order.status}
            </div>

            <h4>Items:</h4>

            <ul>

                ${order.items.map(item =>

                    `<li>
                        ${item.name} × ${item.quantity}
                    </li>`

                ).join("")}

            </ul>

        `;


        container.appendChild(div);

    });

}


loadOrders();