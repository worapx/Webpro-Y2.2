const express = require('express')
const app = express()
const port = 3000

const path = require('path'); //อ้างอิงไฟล์ที่อยู่ใน directory
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

    app.get('/recipe', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'recipe_details.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}, press Ctrl-C to terminate....`)
})