const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// Connect to SQLite database
let db = new sqlite3.Database('employees.db', (err) => {    
  if (err) {
      return console.error(err.message);
  }
  console.log('Connected to the SQlite database.');
});

app.get('/', function (req, res) {
    res.render('home');
})

app.get('/create', function (req, res) {
    // create table 
    const sql  = ` CREATE TABLE employees (
        EmployeeId INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
        LastName NVARCHAR(20)  NOT NULL,
        FirstName NVARCHAR(20)  NOT NULL,
        Title NVARCHAR(30),
        Phone NVARCHAR(24),
        Email NVARCHAR(60) ); `; 

    db.run(sql, (err) => { 
        if (err) { 
            return console.error('Error creating table:', err.message); 
        } 
        console.log('Table created successful'); 
    });
});

// app.get('/insert', function (req, res) {
//      // insert data 
//     let sql = `INSERT INTO .... `;
//     // insert one row into the langs table
//     db.run(sql, function(err) {
//     if (err) {
//         return console.log(err.message);
//     }
//     // get the last insert id
//     console.log(`A row has been inserted`);
//     });
// });

app.get('/delete/:id', function (req, res) {

    const id = req.params.id; //แกะค่า id จากพารามิเตอร์
    // let sql = `DELETE FROM employees WHERE EmployeeId = ${req.params.id}`;

    // delete data 
   let sql = `DELETE FROM employees WHERE EmployeeId = ${id}`;

    // delete a row based on id
    db.run(sql, function(err) {
    if (err) {
        return console.error(err.message);
    }
    console.log(`Row(s) deleted.`);
    });
    res.redirect('/show');
});

app.get('/form', function (req, res) {
    res.sendFile(path.join(__dirname, "/public/form.html"));
});

// 
app.get('/formget', function (req, res) {
    // let formdata = {
    //     id: req.query.id,
    //     fname: req.query.fname,
    //     // ...
    // };
    // console.log(formdata);  
    //
    const { id, lname, fname, title, phone, email } = req.query;

    let sql = `INSERT INTO employees (EmployeeId, LastName, FirstName, Title, Phone, Email) VALUES (?, ?, ?, ?, ?, ?)`;
    console.log(sql);
    db.run(sql, [id, lname, fname, title, phone, email], (err) => {
        if (err) {
            return console.error('Error inserting data:', err.message);
        }
        console.log('Data inserted successful'); 
        res.redirect('/show');       
    });
});

app.get('/show', function (req, res) {
  const query = 'SELECT * FROM employees';
  db.all(query, (err, rows) => {
    if (err) {
      console.log(err.message);
    }
    console.log(rows);
    res.render('show', { data : rows });
  });
});

// app.get('/show', function (req, res) {
//   const query = 'SELECT * FROM employees';
//     db.all(query, (err, rows) => {
//     if (err) {
//       console.log(err.message);
//     }
//     console.log(rows);
//     res.render('show', { data : rows });
//   });
// });

// static resourse & template engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');
// For parsing form data
app.use(express.urlencoded({ extended: true }));

// routing path



// Starting the server
app.listen(port, () => {
   console.log("Server started.");
 });