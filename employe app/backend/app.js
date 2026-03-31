var express = require("express");
var port = 3000;
var cors = require("cors")
//db
require("./db");
//import model file
var employee = require("./model");


var app = express();
//middleware
app.use(express.json());
app.use(cors());

//API endpoint
app.get("/",async (req,res) =>{
    try{
        const employe = await employee.find();
        res.json(employe);
    }catch (err){
     res.status(500).json({message: err.message})
    }
    
});
//to add employee data
app.post("/", async (req,res)=>{
    try{
        await employee(req.body).save()
        res.json({message:"employee added suscessfully"})
    }catch (err){
        res.status(500).json({message: err.message});
        
    }

});
app.delete("/:id",async (req,res) =>{
    try{
        await employee.findByIdAndDelete(req.params.id);
        res.json({message:"emplyee deleted succesfully"});
    }catch(error){
        res.status(500).json({message: error.message});
    }
    
});
app.put("/:id",async(req,res)=>{
    try{
        await employee.findByIdAndUpdate(req.params.id,req.body);
        res.json({message: "employee updated succesfully"});
  }catch(err) {
    res.status(500).json({error:err.message});
  }

});

app.listen(port,function(){
    console.log(`server is running on port ${port}`);
});
