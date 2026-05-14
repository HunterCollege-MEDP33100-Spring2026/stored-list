var express = require('express');
var router = express.Router();
const Items = require('../models/items');

/* GET home page. */
//your code goes here
router.get('/', async function (req, res, next) {
    const list = await Items.find();

    res.render('index', {
        title: 'Horror Facts',
        list: list
    });
});

module.exports = router;