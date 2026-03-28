const express = require("express");
const path = require("path");
const port = 3000;
const sqlite3 = require('sqlite3').verbose();

// Creating the Express server
const app = express();

// static resource & templating engine
app.use(express.static('public'));
// Set EJS as templating engine
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const endpoint = 'http://webdev.it.kmitl.ac.th:4000/restaurant'; //เปลี่ยนเป็น endpoint ที่ถูกต้องสำหรับข้อมูลที่คุณต้องการแสดง
    fetch(endpoint) //ใช้ fetch เพื่อดึงข้อมูลจาก endpoint
        .then(response => response.json()) //แปลงข้อมูลที่ได้รับเป็น JSON
        .then(wsdata => { //ทำงานกับข้อมูลที่ได้รับ
            console.log(wsdata);
            res.render('show', { data: wsdata }); //ส่งข้อมูลไปยังเทมเพลต EJS เพื่อแสดงผล
        })
        .catch(error => {
            console.log(error);
        });
});

app.get('/detail/:id', function (req, res) {
    // const targetId = req.params.id;
    const endpoint = 'http://webdev.it.kmitl.ac.th:4000/restaurant';

    fetch(endpoint)
        .then(response => response.json())
        .then(wsdata => {
            const result = wsdata.find(item => item.product_id == req.params.id);

            if (result) {
                res.render('detail', { data: result });
            } else {
                res.status(404).send("Data not found");
            }
        })
        .catch(error => {
            console.log(error);
            res.status(500).send("Error fetching data");
        });
});


app.listen(port, () => {
  console.log(`Starting server at port ${port}`);
});