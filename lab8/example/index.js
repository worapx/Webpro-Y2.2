// index.js

const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.get('/',  (req, res) => {
    res.send(`<a href="/create">Create Table</a><br>
        <a href="/insert">Insert Data</a><br>
        <a href="/showdata">Show Data</a><br>
        <a href="/form">Instructor Form</a>
        `);
});

app.get('/create',  (req, res) => {
    // Create table in MySQL database (เขียนแบบ MySQL)
    const sql = `Create Table if not exists instructors (
        ID varchar(5) not null,
        name varchar(50) not null,
        dept_name varchar(20) not null,
        salary float,
        Primary Key (ID)
    )`;

    conn.query(sql, function (err, result) {
        if (err) throw err;
        console.log("Table created or already exists");
        res.send("Table created or already exists");
    });
    // then, Insert data into the table    

});

app.get('/insert',  (req, res) => {
    // Insert data into the table
    const sql = `Insert into instructors (ID, name, dept_name, salary)
    values ('10101', 'Srinivasan', 'Comp. Sci.', 65000),
           ('12121', 'Wu', 'Finance', 90000),
           ('15151', 'Mozart', 'Music', 40000),
           ('22222', 'Einstein', 'Physics', 95000),
           ('32343', 'El Said', 'Music', 45000),
           ('33456', 'Goldberg', 'Comp. Sci.', 75000),
           ('45565', 'Katz', 'Comp. Sci.', 55000);`;

    conn.query(sql, function (err, result) {
        if (err) throw err;
        console.log("5 records inserted");
        res.send("5 records inserted");
    });
});

app.get('/showdata', (req, res) => {

    const sql = 'SELECT * FROM instructors;';
    conn.query(sql, (err, result) => {
        if (err) throw err;
        console.log(result);
        res.render('show', { data: result });
    });
});

app.get('/form', function (req, res) {
    res.sendFile(path.join(__dirname, "/public/form.html"));
});

app.get('/formget', (req, res) => {
    // read data from query string 

    //1. แบบ individual
    const id = req.query.id;
    const name = req.query.name;
    const dept_name = req.query.deptname;
    const salary = req.query.salary;

    //2. แบบ object destructuring
    // const { id, name, deptname, salary } = req.query;
    
    const insertSql = "INSERT INTO instructors (ID, name, dept_name, salary) VALUES (?, ?, ?, ?)";
    
    conn.query(insertSql,[id, name, dept_name, salary], (err, result) =>{
        if (err) throw err;
        console.log("Data inserted");
        res.send("Data inserted");
    });
});

// เพิ่มใช้งานไฟล์ database.js
const conn = require('./database'); 

// static resourse & template engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');
// For parsing form data
app.use(express.urlencoded({ extended: true })); 

// routing 



app.listen(port, () => {
    console.log(`listening to port ${port}`);
}); 