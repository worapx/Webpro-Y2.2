const express = require("express");
const path = require("path");
const port = 4000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// Set EJS as templating engine
app.set('view engine', 'ejs');
// For parsing form data
app.use(express.urlencoded({ extended: true }));

// Connect to SQLite database
let db = new sqlite3.Database('orders.db', (err) => {
    if (err) {
        return console.error(err.message);
    }
    console.log('Connected to the SQlite database.');
});

// routing path
app.get('/', function (req, res) {
    const query = 'SELECT * FROM orders; ';
    db.all(query, (err, rows) => {
        if (err) {
            console.log(err.message);
        }
        // console.log(rows);
        res.render('show', { data: rows });
    });
});

app.post('/addorder', (req, res) => {
    const { customer, product, address, phone } = req.body;
    const sql = `INSERT INTO orders (Customer, Product, Address, Phone, Status) VALUES (?, ?, ?, ?, 'รอดำเนินการ')`;
    
    db.run(sql, [customer, product, address, phone], (err) => {
        if (err) return console.error(err.message);
        res.redirect('/');
    });
});

app.post('/update', (req, res) => {
    const { id, status } = req.body;
    const sql = `UPDATE orders SET Status = ? WHERE ID = ?`;
    
    db.run(sql, [status, id], (err) => {
        if (err) return console.error(err.message);
        res.redirect('/');
    });
});

// Starting the server
app.listen(port, () => {
    console.log("Server started.");
});