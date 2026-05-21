var express = require('express');
var router = express.Router();

const Item = require('../models/items');

router.get('/', async function (req, res) {
    try {
        const items = await Item.find();

        res.render('index', {
            title: 'Stored List',
            items: items
        });
    } catch (error) {
        console.log('Error getting items:', error);
        res.render('index', {
            title: 'Stored List',
            items: []
        });
    }
});

router.post('/add', async function (req, res) {
    await Item.create({
        title: req.body.title,
        description: req.body.description
    });

    res.redirect('/');
});

router.post('/delete/:id', async function (req, res) {
    await Item.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

router.get('/edit/:id', async function (req, res) {
    const item = await Item.findById(req.params.id);

    res.render('edit', {
        item: item
    });
});

router.post('/edit/:id', async function (req, res) {
    await Item.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        description: req.body.description
    });

    res.redirect('/');
});

module.exports = router;