import React from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/esm/Container';
import { useState } from 'react';
import{Link, useNavigate} from 'react-router-dom'
import { useAuth } from '../context/auth';
function Signin() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [auth,setAuth]=useAuth()
     let navigate= useNavigate()
     function loginuser(e)
    {
        e.preventDefault()
        let u = {email,password}
        fetch("https://ecombackend-3-dk00.onrender.com/auth/login-user",{
          method:"post",
          headers:{
            "content-type":"application/json"
          },
          body:JSON.stringify(u)
        }).then((res1)=>{
          res1.json().then((res2)=>{
            console.log(res2);
            alert("User logged in suceccfully")
            setAuth({
              ...auth,
              user:res2.user,
              token:res2.token
            })
            localStorage.setItem("auth",JSON.stringify(res2))
            navigate("/")
          })
        })
    }   
  return (
    <div>
       <Container className='text-center mt-5'>
    <Form className='w-25 mx-auto d-block' onSubmit={loginuser}>
        <h3 className='mb-4'>User Login Form</h3>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email" alue={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Password" alue={password} onChange={(e)=>setPassword(e.target.value)} />
      </Form.Group>
      <Button variant="primary" type='submit' className='my-3'>Submit</Button>
      <Link to="/forgotpass"className='text-dark ms-4 text-decoration-none'>Forgot Password?</Link>
    </Form>
    </Container>
    </div>
  )
}

export default Signin