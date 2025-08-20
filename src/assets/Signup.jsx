import React from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/esm/Container';
import { useState } from 'react';
import{useNavigate} from 'react-router-dom'
function Signup() {
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [address,setAddress]=useState("")
    const [phone,setPhone]=useState("")
    const [answer,setAnswer]=useState("")
    let navigate=useNavigate()
    function adduser(e)
    {
        e.preventDefault()
        let u = {name,email,password,address,phone,answer}
        fetch("https://ecombackend-3-dk00.onrender.com/auth/create-user",{
          method:"post",
          headers:{
            "content-type":"application/json"
          },
          body:JSON.stringify(u)
        }).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2);
            alert("new user created successfuly")
            navigate("/signin")
          })
        })
    }   
  return (
   <div>
    <Container className='text-center mt-5'>
    <Form className='w-25 mx-auto d-block' onSubmit={adduser}>
        <h3 className='mb-4'>User Registration Form</h3>
        <Form.Group className="mb-3" controlId="formGroupName">
        <Form.Control type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email" alue={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Password" alue={password} onChange={(e)=>setPassword(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupAddress">
        <Form.Control type="text" placeholder="Enter address" alue={address} onChange={(e)=>setAddress(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPhone">
        <Form.Control type="text" placeholder="Enter Phone" alue={phone} onChange={(e)=>setPhone(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupAnswer">
        <Form.Control type="text" placeholder="which is your favourate sports?" alue={answer} onChange={(e)=>setAnswer(e.target.value)}/>
      </Form.Group>
      <Button variant="primary" type='submit' className='my-3'>Submit</Button>
    </Form>
    </Container>
    </div>
  )
}

export default Signup