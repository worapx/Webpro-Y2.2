const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// Connect to SQLite database
let db = new sqlite3.Database('userdata.db', (err) => {
    if (err) {
        return console.error(err.message);
    }
    console.log('Connected to the SQlite database.');
});

// static resourse & templating engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// routing path
app.get('/', function (req, res) {
    const query = 'SELECT * FROM users; ';
    db.all(query, (err, rows) => {
        if (err) {
            console.log(err.message);
        }
        // console.log(rows);
        res.render('show', { data: rows });
    });
});

app.get('/details/:ID', function (req, res) {
    const query = `SELECT * FROM users WHERE ID = ${req.params.ID}`;

     db.all(query, (err, rows) => {
        if (err) throw err;

        console.log(rows);
        res.render('detail', { data : rows });
      });
});

// Starting the server
app.listen(port, () => {
   console.log("Server started.");
 });