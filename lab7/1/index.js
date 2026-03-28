const express = require('express')
const app = express()
const port = 3000

const path = require('path'); //อ้างอิงไฟล์ที่อยู่ใน directory
app.use(express.static('public'));

app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/home.html'));
});

app.get('/about', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/about.html'));
});

app.get('/samoyed', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/samoyed.html'));
});

app.get('/husky', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/husky.html'));
});

app.get('/golden', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/golden.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}, press Ctrl-C to terminate....`)
})