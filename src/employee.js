const mongoose = require('mongoose');
const Employee = new mongoose.Schema({
firstName: String,
lastName: String,
email: String,
phoneNumber: Number,

});
module.exports = mongoose.model(
'employee', Employee, 'employees');
