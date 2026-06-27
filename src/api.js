const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const StudentModel = require('./Employee');
// Connecting to database
const query = "mongodb://localhost:27017/employeeDetails"

mongoose.connect(query)
.then(()=>{
    console.log("Database connected successfully");

})
.catch((error)=>{
    console.log("Error connected to the database:"+error)
});
// const db = (query);
// mongoose.Promise = global.Promise;
// mongoose.connect(db, {
// useNewUrlParser: true,
// useUnifiedTopology: true
// }, function (error) {
// if (error) {
// console.log("Error!" + error);
// }
// });
module.exports = router;