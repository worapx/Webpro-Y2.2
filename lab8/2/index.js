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
    res.sendFile(path.join(__dirname, 'public/login.html'));
});

app.post("/login", (req, res) => {
    const { identifier, password } = req.body; 

    const sql = "SELECT * FROM Users WHERE (username = ? OR email = ?) AND password = ?";

    conn.query(sql, [identifier, identifier, password], (err, results) => {
        if (err) throw err;

        if (results.length > 0) {
            console.log("Login Successful");
            res.render('show', { data: results });
        } else {
            console.log("Invalid Credentials");
            res.send('<script>alert("Invalid username/email or password."); window.location.href = "/";</script>');
        }
    });
});

app.listen(port, () => {
    console.log(`listening to port ${port}`);
}); 