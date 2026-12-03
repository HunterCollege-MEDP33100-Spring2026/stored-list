var express = require('express');
var router = express.Router();
const Items = require('../models/items');

/* GET home page. */
router.get('/', function (req, res, next) {
    Items.find()
        .then(function (data) {
            console.log(data);
            res.render('index', { title: 'Cake Grocery List', list: data });
        })
        .catch(function (error) {
            console.log('Something went wrong', error);
            next(error);
        });
});
module.exports = router;
