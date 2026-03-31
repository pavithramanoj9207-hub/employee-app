import { Button, TextField, Typography } from '@mui/material'
import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Reg = () => {
    var navigate = useNavigate()
        var[empData, setEmpdata] = useState(
        {Empname:'',phno:'',Department:'',Email:''});
        const inputHandler = (e)=>{
            setEmpdata({...empData,[e.target.name]: e.target.value})
            console.log(empData);
            
        };
        const submitHandler =()=>{
            axios  
            .post("http://localhost:3000/",empData)
            .then((res)=>{
                console.log(res)
                alert(res.data.message);
                navigate("/");
            })
            .catch((err)=>{
                console.log(err)
            })
        }

  return (
    <div>
      <form action="">
            <Typography variant="h3">
                Registration form

            </Typography>
            <br/><br/>
            <TextField variant="outlined" label="Empname" name="Empname" value={empData.Empname} onChange={inputHandler}/>
            <br/><br/>
            <TextField variant="outlined" label="Email" name="Email" value={empData.Email} onChange={inputHandler}/> 
             <br/><br/>
            <TextField variant="outlined" label="phno" name="phno " value={empData.phno} onChange={inputHandler}/>
            <br/><br/>
            <TextField variant="outlined" label="department" name="Department" 
            value={empData.Department} onChange={inputHandler}/>
            <br/><br/>
            <Button variant="contained" onClick={submitHandler}>submit</Button>


        </form>
    </div>

  )
}

export default Reg
