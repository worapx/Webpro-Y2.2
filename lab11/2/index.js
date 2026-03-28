const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const path = require('path');
const PORT = 3000;
const sqlite3 = require('sqlite3').verbose();
const app = express();

// Middleware setup
app.use(cookieParser());
app.use(session({
  secret: 'your-secret-key-for-your-store', 
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 10 * 60000 } 
}));

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.redirect('/menu');
});

app.get('/menu', (req, res) => {  
  const endpoint = 'http://webdev.it.kmitl.ac.th:4000/restaurant';
    fetch(endpoint)
        .then(response => response.json())
        .then(wsdata => {
            // console.log(wsdata);
            res.render('showproduct', { data: wsdata });
        })
        .catch(error => {
            console.log(error);
        });
});

// add to cart route
app.get('/add-to-cart/:item', (req, res) => {
    const item = req.params.item;
    if (!req.session.cart) {
        req.session.cart = {};
    }
    // Add item to cart
        if (req.session.cart[item]) { //ถ้ามี item นี้อยู่ใน cart แล้ว ให้เพิ่มจำนวน
        req.session.cart[item] += 1;
    } else {
        req.session.cart[item] = 1; //ถ้าไม่มี item นี้อยู่ใน cart ให้เพิ่ม item นี้เข้าไปใน cart และตั้งจำนวนเป็น 1
    }
    console.log(`Item '${item}' added to cart...`);
    res.redirect('/menu');
});

// View cart
app.get('/cart', (req, res) => {
    const cart = req.session.cart || {};
    const itemIds = Object.keys(cart);
    const endpoint = 'http://webdev.it.kmitl.ac.th:4000/restaurant';

    fetch(endpoint)
        .then(response => response.json())
        .then(wsdata => {
            const result = wsdata.filter(item => itemIds.includes(item.product_id.toString())).map(item => {
                    return { ...item, qty: cart[item.product_id] };
                });;

            if (result) {
                res.render('cart', { data: result });
            } else {
                res.status(404).send("Data not found");
            }
        })
        .catch(error => {
            console.log(error);
            res.status(500).send("Error fetching data");
        });
});

// Clear cart
app.get('/clear-cart', (req, res) => {
    req.session.cart = {};
    res.redirect('/cart');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});