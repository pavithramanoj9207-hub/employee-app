//import mongoose
var mongoose=require("mongoose")

//create a schema for the data
var employeeschema = mongoose.Schema({
   Empname : String,
   EmpId : String,
   Email : String,
   phno : String,
   Department: String,
})

//create a model for the data
var Employeemodel = mongoose.model("Employee",employeeschema);
//export the model to use in other files
module.exports = Employeemodel;