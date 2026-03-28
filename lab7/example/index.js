const express = require('express') //ระบุว่าเราใช้ library express
const app = express()
const port = 3000

const path = require('path'); //อ้างอิงไฟล์ที่อยู่ใน directory
// Serve static files from multiple directories
app.use(express.static('public'));
// app.use(express.static('files'));
// Or specify a virtual path prefix
// app.use('/static', express.static(path.join(__dirname, 'public')))

app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/home.html'));
});

// app.get('/', function(req, res){
//   let html = ` <h1>Welcome to the Fundamental Web Programming!</h1>
//   <ul>
//     <li><a href="/">Home</a></li>
//     <li><a href="/hello">Hello</a></li>
//   </ul>
//   `
//   res.send(html);
// });

app.get('/hello', function(req, res){
  res.send("Hello World!, via GET");
});

app.get('/about', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/about.html'));
});

app.get('/form', function(req, res) {
    res.sendFile(path.join(__dirname, '/public/form.html'));
});

// Route handling query parameters
app.get('/submitform', (req, res) => {
  // Access query parameters using req.query
  const { fname, lname } = req.query;
  res.send(`First name: ${fname}, Last name: ${lname}`);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}, press Ctrl-C to terminate....`)
})