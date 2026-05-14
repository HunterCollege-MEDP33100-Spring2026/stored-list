// Your code goes here
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    fact: String
});

module.exports = mongoose.model('Items', itemSchema);