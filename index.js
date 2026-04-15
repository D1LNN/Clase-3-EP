const express = require('express');

const app = express();

const productos = require('./data/productos.json');

const PORT = 3005;

app.use(express.json());

app.get('/productos', ( _ , res) => {
    res.status(200).json(productos);
});

app.get('/productos/:idProducto', (req, res) => {
    const id = req.params.idProducto;

    if (isNaN(id)) {
        res.status(400).json({ message: 'El id del producto debe ser un número' });
        return;
    }

    const producto = productos.find(p => p.id === +id);

    if (!producto) {
        res.status(404).json({ message: `Producto con id ${id} no encontrado` });
        return;
    }
    res.status(200).json(producto);
});

app.post('/productos', (req, res) => {
    let { id, ...data } = req.body;
    const ids = productos.map(p => p.id);

    /*
    if (data.id) {
        res.status(400).json({ message: 'No se debe enviar el id del producto, este se asigna automáticamente' });
        return;
    }
    */

    if (id && ids.includes(id)) {
        id = null;
    }
    
    if (!id) {;
        id = Math.max(0, ...ids) + 1;
    }

    productoNuevo = { id, ...data };

    productos.push(productoNuevo);

    res.status(201).json(productoNuevo);
});

app.delete('/productos/:idProducto', (req, res) => {
    const id = req.params.idProducto;
    
    if (isNaN(id)) {
        res.status(400).json({ message: 'El id del producto debe ser un número' });
        return;
    }

    const index = productos.findIndex(p => p.id === +id);

    if (index === -1) {
        res.status(404).json({ message: `Producto con id ${id} no encontrado` });
        return;
    }

    const productoEliminado = productos.splice(index, 1)[0];

    res.status(200).json({ message: `Producto con id ${id} eliminado`, producto: productoEliminado });
});

app.get('/productos/categorias/list', ( _ , res) => {
    const categorias = [...new Set(productos.map(p => p.categorias))];

    res.status(200).json({ categorias });
});

app.get('/productos/categorias/valorizado', ( _ , res) => {
    const categoriasValor = productos.reduce((arr, p) => {
        const cate = arr.find(c => c.categoria === p.categorias);
        if (!cate) {
            arr.push({ categoria: p.categorias, valor: p.precio * p.stock });
            return arr;
        }
        cate.valor += p.precio * p.stock;
        return arr;
    }, []);

    res.status(200).json({ categoriasValor });
});

app.listen(PORT, (err) => {
    if (err) {
        console.error(err.message);
        process.exit(1);
    }
    console.log(`La app está escuchando en el puerto ${PORT}`);
});