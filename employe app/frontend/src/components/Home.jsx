import React, { useEffect, useState } from 'react'
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios';
const Home = () => {
    var[emp,setemp] = useState([]);
    useEffect(() => {
        axios
           .get("http://localhost:3000/")
           .then((res)=>{
              console.log(res.data)
              setemp(res.data)
           })
           .catch(() =>{
            console.log(err)
           })
    
    },[]);
    const delehandler=(id) =>{
        console.log(id)
        axios
        .delete(`http://localhost:3000/${id}`)
        .then((res)=>{
            alert(res.data.message);
            window.location.reload();
        })
        .catch((err)=>{
            console.log(err)
        })
    }
    
      
        

  return (
    <div>
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Emp name</TableCell>
                        <TableCell>Ph no</TableCell>
                        <TableCell>Department</TableCell>
                        <TableCell>Email</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {emp.map((val)=>{
                        return(
                            <TableRow>
                                <TableCell>{val.Empname}</TableCell>
                                <TableCell>{val.phno}</TableCell>
                                <TableCell>{val.Department}</TableCell>
                                <TableCell>{val.Email}</TableCell>
                                <TableCell>
                                    <Button variant='contained' color="error"
                                    onClick={() =>{delehandler(val._id)}}>
                                    delete
                                    </Button>
                                    

                                
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  )
}

export default Home
