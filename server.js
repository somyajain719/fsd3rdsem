const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

// Public folder
app.use(express.static(path.join(__dirname, "public")));


// ===============================
// FOOD MENU
// ===============================

let menu = [

    {
        id: 1,
        name: "Veg Burger",
        price: 60,
        category: "Snacks",
        available: true,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },

    {
        id: 2,
        name: "Veg Momos",
        price: 50,
        category: "Snacks",
        available: true,
        image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=500"
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 80,
        category: "Meals",
        available: true,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },

    {
        id: 4,
        name: "Paneer Roll",
        price: 70,
        category: "Meals",
        available: true,
        image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?w=500"
    },

    {
        id: 5,
        name: "Cold Coffee",
        price: 50,
        category: "Drinks",
        available: true,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },

    {
        id: 6,
        name: "Lemon Soda",
        price: 30,
        category: "Drinks",
        available: true,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500"
    }

];


// ===============================
// GET MENU
// ===============================

app.get("/api/menu", (req, res) => {

    res.json(menu);

});


// ===============================
// ORDERS
// ===============================

let orders = [];

let nextOrderId = 1001;


// Place order

app.post("/api/orders", (req, res) => {

    const { items, total } = req.body;

    if (!items || items.length === 0) {

        return res.status(400).json({
            message: "Cart is empty"
        });

    }

    const order = {

        id: nextOrderId++,

        token: Math.floor(
            100 + Math.random() * 900
        ),

        items: items,

        total: total,

        status: "Order Placed",

        createdAt: new Date()

    };


    orders.push(order);


    res.json({

        message: "Order placed successfully",

        order: order

    });

});


// Get orders

app.get("/api/orders", (req, res) => {

    res.json(orders);

});


// Update order status

app.put("/api/orders/:id", (req, res) => {

    const id = Number(req.params.id);

    const { status } = req.body;

    const order = orders.find(
        order => order.id === id
    );


    if (!order) {

        return res.status(404).json({
            message: "Order not found"
        });

    }


    order.status = status;


    res.json(order);

});


// ===============================
// ADMIN - ADD FOOD
// ===============================

app.post("/api/menu", (req, res) => {

    const {
        name,
        price,
        category,
        image
    } = req.body;


    if (!name || !price || !category) {

        return res.status(400).json({

            message: "Please enter all details"

        });

    }


    const newFood = {

        id: Date.now(),

        name: name,

        price: Number(price),

        category: category,

        available: true,

        image: image || ""

    };


    menu.push(newFood);


    res.json({

        message: "Food added successfully",

        food: newFood

    });

});


// ===============================
// DELETE FOOD
// ===============================

app.delete("/api/menu/:id", (req, res) => {

    const id = Number(req.params.id);


    menu = menu.filter(
        food => food.id !== id
    );


    res.json({

        message: "Food deleted successfully"

    });

});


// ===============================
// CHANGE FOOD AVAILABILITY
// ===============================

app.put("/api/menu/:id", (req, res) => {

    const id = Number(req.params.id);


    const food = menu.find(
        item => item.id === id
    );


    if (!food) {

        return res.status(404).json({

            message: "Food not found"

        });

    }


    food.available = !food.available;


    res.json(food);

});


// ===============================
// START SERVER
// ===============================

app.listen(PORT, () => {

    console.log(
        `Smart Canteen running at http://localhost:${PORT}`
    );

});