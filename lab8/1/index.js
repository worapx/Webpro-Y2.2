// index.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// static resourse & template engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');
// For parsing form data
app.use(express.urlencoded({ extended: true }));

// routing 

// เพิ่มใช้งานไฟล์
const conn = require('./database'); 

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public/register.html'));
});

app.get("/register", (req, res) => {

    const createSql = `CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(100),
        firstname VARCHAR(100),
        lastname VARCHAR(100),
        age INT,
        address TEXT,
        phone VARCHAR(20)
    )`;

    conn.query(createSql, (err, result) => {
        if (err) throw err;
        console.log("Users table is ready");
    });

    const { username, password, email, firstname, lastname, age, address, phone } = req.query;

    console.log("Data received via GET:", req.query); 

    const sql = `INSERT INTO Users (username, password, email, firstname, lastname, age, address, phone) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    conn.query(sql, [username, password, email, firstname, lastname, age, address, phone], (err, result) => {
        if (err) throw err;
        console.log("Registration Successful");
        res.sendFile(path.join(__dirname, 'public/register.html'));
    });
});

app.get('/showdata', (req, res) => {
    conn.query('SELECT * FROM Users', (err, result) => {
        if (err) throw err;
        res.render('show', { data: result }); 
    });
});

app.listen(port, () => {
    console.log(`listening to port ${port}`);
}); 