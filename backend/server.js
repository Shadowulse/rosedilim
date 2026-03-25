const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// Serve Frontend static files from the parent directory's frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));

// Load products
const getProducts = () => {
    const data = fs.readFileSync(path.join(__dirname, 'products.json'));
    return JSON.parse(data);
};

// API Endpoints
app.get('/api/products', (req, res) => {
    try {
        const products = getProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products" });
    }
});

// Serve frontend main page on the root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Serve Admin page
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/admin.html'));
});

app.post('/api/products', (req, res) => {
    try {
        const products = getProducts();
        const newProduct = {
            id: Date.now(),
            ...req.body
        };
        products.push(newProduct);
        fs.writeFileSync(path.join(__dirname, 'products.json'), JSON.stringify(products, null, 2));
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: "Error saving product" });
    }
});

app.delete('/api/products/:id', (req, res) => {
    try {
        const products = getProducts();
        const productId = parseInt(req.params.id);
        const filteredProducts = products.filter(p => p.id !== productId);
        fs.writeFileSync(path.join(__dirname, 'products.json'), JSON.stringify(filteredProducts, null, 2));
        res.json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product" });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Rosedilima Backend running at http://localhost:${PORT}`);
});
