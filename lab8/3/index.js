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

// เพิ่มใช้งานไฟล์
const conn = require('./database'); 

// routing 
const fs = require('fs');
const csv = require('csv-parser');

app.get('/', (req, res) => {
    const results = [];
    fs.createReadStream('albums.csv')
        .pipe(csv())
        .on('data', (rawRow) => {
            const data = {};
            Object.keys(rawRow).forEach(key => {
                const cleanKey = key.trim().replace(/^\uFEFF/, ''); // ลบ BOM และช่องว่างออก
                data[cleanKey] = rawRow[key];
            });

            if (data._6) {
                data.album = data.album + "," + data.year;
                data.year = data.genre;
                data.genre = data.album_cover;
                data.album_cover = data._6;
                delete data._6;
            }
            results.push(data);
        })
        .on('end', () => {
            res.render('show', { data: results });
        });
});

// app.get("/", (req, res) => {
//     res.render('show', { data: [] });
// });

app.listen(port, () => {
    console.log(`listening to port ${port}`);
}); 