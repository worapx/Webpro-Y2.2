const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// Connect to SQLite database
let db = new sqlite3.Database('todo.db', (err) => {    
  if (err) {
      return console.error(err.message);
  }
  console.log('Connected to the SQlite database.');

    // สร้างตารางเมื่อเชื่อมต่อเสร็จสิ้น (อิงตามโครงสร้างในไฟล์)
    const createTableQuery = `
    CREATE TABLE IF NOT EXISTS todo (
        ID INTEGER PRIMARY KEY AUTOINCREMENT,
        Title VARCHAR(100) NOT NULL,
        Description VARCHAR(255) NOT NULL,
        Deadline VARCHAR(100) NOT NULL,
        Completed boolean NOT NULL default false
    )
  `;

    db.run(createTableQuery, (err) => {
        if (err) {
            console.error("Error creating table:", err.message);
        } else {
            console.log("Table 'todo' created or already exists.");
        }
    });
});

// static resource & templating engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/form', function (req, res) {
    res.sendFile(path.join(__dirname, "/public/form.html"));
});

app.post('/formget', function (req, res) {
    const {title, description, deadline} = req.body;
    
    let sql = "INSERT INTO todo (Title, Description, Deadline) VALUES (?, ?, ?)";
    console.log(sql);
    db.run(sql, [title, description, deadline], (err) => {
        if (err) {
            return console.error('Error inserting data:', err.message);
        }
        console.log('Data inserted successful');       
        res.redirect('/'); 
    });
})

app.get('/list', function (req, res) {
    let sql = "SELECT * FROM todo";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return console.error('Error fetching data:', err.message);
        }
        res.json(rows);
    });
});

app.get("/", (req, res) => {
  const endpoint = 'http://localhost:3000/list'; 
    fetch(endpoint)
        .then(response => response.json())
        .then(wsdata => {
            console.log(wsdata);
            res.render('show', { data: wsdata });
        })
        .catch(error => {
            console.log(error);
        });
});

app.listen(port, () => {
  console.log(`Starting server at port ${port}`);
});
