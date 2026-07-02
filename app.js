const express = require('express');
const mysql = require('mysql2');

const app = express();

// ==========================
// Middleware
// ==========================
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

// ==========================
// MySQL Connection
// ==========================
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'RP738964$',
    database: 'c237_supermarketapp'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// ==========================
// Home Page
// ==========================
app.get('/', (req, res) => {

    const sql = 'SELECT * FROM products';

    connection.query(sql, (error, results) => {

        if (error) {
            console.error(error);
            return res.send('Error retrieving products');
        }

        res.render('index', {
            products: results
        });

    });

});

// ==========================
// Product Details
// ==========================
app.get('/product/:id', (req, res) => {

    const productId = req.params.id;

    const sql = 'SELECT * FROM products WHERE productId = ?';

    connection.query(sql, [productId], (error, results) => {

        if (error) {
            console.error(error);
            return res.send('Error retrieving product');
        }

        if (results.length > 0) {
            res.render('product', {
                product: results[0]
            });
        } else {
            res.send('Product not found');
        }

    });

});

// ==========================
// Display Add Product Page
// ==========================
app.get('/addProduct', (req, res) => {

    res.render('addProduct');

});

// ==========================
// Add Product
// ==========================
app.post('/addProduct', (req, res) => {

    const { name, quantity, price, image } = req.body;

    const sql = `
        INSERT INTO products (productName, quantity, price, image)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(sql, [name, quantity, price, image], (error, results) => {

        if (error) {
            console.error(error);
            return res.send('Error adding product');
        }

        res.redirect('/');

    });

});

// ==========================
// Start Server
// ==========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});