const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const EmployeeModel = require('./Employee');
// Connecting to database
const query = "mongodb://localhost:27017/employeeDetails"

mongoose.connect(query)
.then(()=>{
    console.log("Database connected successfully");

})
.catch((error)=>{
    console.log("Error connected to the database:"+error)
});
router.post ('/save', async (req, res)=> {

    const { firstName,
        lastName,
        email,
        phoneNumber,
        hireDate,
        JobID,
        Salary} = req.body
    try{
        const newEmployee = new EmployeeModel({
            firstName,
        lastName,
        email,
        phoneNumber,
        hireDate,
        JobID,
        Salary
       
        });
        
        const data = await newEmployee.save();
        res.status(201).send("Employee data inserted successfully");
    } catch (error){
        console.error("Error saving employee:", error);
        res.status (500).send ("Internal Server Error");

    }
    

    
});
router.get ('/findall', async (req, res)=> {
    try { 
        const allEmployees = await EmployeeModel.find ({});
        res.status(200).json(allEmployees);
    } catch (error ){
        console.error ("Error retreiving all employees :", error);
        res.status(500).send ("Internal Server Error");
    }
});
router.get ('/findfirst', async (req, res)=> {
    try { 
        const firstEmployee = await EmployeeModel.findOne ({});
        if (!firstEmployee){
            return res.status (404).json ({ message : "No employees found"});
        }
        res.status(200).json(firstEmployee);
    } catch (error ){
        console.error ("Error retreiving all employees :", error);
        res.status(500).send ("Internal Server Error");
    }
});
router.delete('/delete/:id',async (req, res)=>{
    try {
        const targetID = req.params.id;
        const result = await EmployeeModel.deleteOne ({JobID : targetID});
        if (result.deletedCount===0){
            return res.status(404).json ({message:"Employee not found to delete"})
        }
        res.status (200).json ({message:"Employee Successfully deleted"});
    }catch (error ){
        console.error ("Error deleting employees :", error);
        res.status(500).send ("Internal Server Error");
    }
});



module.exports = router;