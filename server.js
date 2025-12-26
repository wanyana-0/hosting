const express = require('express');
const app = express();
app.use(express.json());
const port=3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.render('try');
});
app.get('/vacations', (req, res) => {
    res.render('vac');
});
app.get('/contact', (req, res) => {
    res.render('contact');
});

app.listen(port, () => console.log(`Server running on port ${port}`));
