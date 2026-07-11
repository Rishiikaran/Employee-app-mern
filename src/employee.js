const mongoose = require('mongoose');
const Employee = new mongoose.Schema({
firstName: String,
lastName: String,
email: String,
phoneNumber: Number,
hireDate: String,
JobID:String,
Salary: Number,

});
module.exports = mongoose.model(
'employee', Employee, 'employees');
