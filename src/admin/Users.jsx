import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/esm/Container'
import Col from 'react-bootstrap/esm/Col'
import Row from 'react-bootstrap/esm/Row'
import Adminmenu from '../assets/Adminmenu'

function Users() {
  const [users,setUsers]=useState([])
  function getusers()
  {
    fetch("https://ecombackend-3-dk00.onrender.com/auth/allusers").then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2);
        setUsers(res2.users)
        
      })
    })
  }
  useEffect(()=>{
    getusers()
  },[])
  return (
    <div>
      <Container>
          <Row>
            <Col md={3}>
            <Adminmenu/>
            </Col>
            <Col md={9}>
            <h3 className='text-center mt-4'>All Users</h3>
                <table className='table m-5'>
                  <thead>
                  <tr><th>NAME</th> <th>EMAIL ADDRESS</th> <th>ADDRESS</th> <th>PHONE NUMBER</th></tr>
                  </thead>
                  <tbody>
                     {
                      users.map((u,i)=>{
                        return(
                          <tr key={i}>
                            <td>{u.name}</td>
                             <td>{u.email}</td>
                              <td>{u.address}</td>
                               <td>{u.phone}</td>
                          </tr>
                        )
                      })
                     }
                  </tbody>
                </table>
            </Col>
          </Row>
      </Container>
    </div>
  )
}

export default Users