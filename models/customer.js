
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const Newcustomer = mongoose.model('Newcustomer', customerSchema);

module.exports = Newcustomer;