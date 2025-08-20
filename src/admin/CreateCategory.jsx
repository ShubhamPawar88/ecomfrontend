import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Adminmenu from '../assets/Adminmenu'
import CategoryForm from '../assets/CategoryForm'
import { useAuth } from '../context/auth'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function CreateCategory() {
  const [name, setName] = useState("")
  const [auth,] = useAuth()
  const [categories, setCategories] = useState([])
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [selected,setSelected]=useState("")
  const[updatedName,setUpdatedName]=useState("")
  function handleSubmit(e) {
    e.preventDefault()
    const data = { name }
    fetch("https://ecombackend-3-dk00.onrender.com/category/create-category", {
      method: "post",
      headers: {
        "Content-type": "application/json",
        "authorization": auth.token
      },
      body: JSON.stringify(data)

    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        alert("Category Created")
        setName("")
        getallcategories()
      })
    })
  }
  function getallcategories() {
    fetch("https://ecombackend-3-dk00.onrender.com/category/all-categories").then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        setCategories(res2.categories)
      })
    })
  }
  useEffect(() => {
    getallcategories()
  }, [])

  function handleUpdate(e)
  {
    e.preventDefault()
    const data={name: updatedName}
    fetch(`https://ecombackend-3-dk00.onrender.com/category/update-category/${selected._id}`,{
      method:"put",
      headers:{
        "authorization":auth.token,
        "Content-type": "application/json",
      },
      body:JSON.stringify(data)
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        setSelected(null)
        setUpdatedName("")
        setShow(false)
        getallcategories()
      })
    })
  }

  function handleDelete(id)
  {
     fetch(`https://ecombackend-3-dk00.onrender.com/category/delete-category/${id}`,{
      method:"delete",
      headers:{
        "authorization":auth.token,
      }
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        getallcategories()
      })
    })
  }
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <Adminmenu />
          </Col>
          <Col md={9}>
            <CategoryForm handleSubmit={handleSubmit} value={name} setValue={setName} />
            <table className='table w-50 mx-auto d-block'>
              <thead>
                <tr><th>Name</th> <th>Activity</th></tr>
              </thead>
              <tbody>
                {
                  categories.map((c, i) => {
                    return (
                      <tr key={i}>
                        <td>{c.name}</td>
                        <td>
                          <Button variant="primary" onClick={()=>{handleShow();
                            setUpdatedName(c.name) ;setSelected(c)}}>
                            Edit
                          </Button>

                          <Modal show={show} onHide={handleClose}>
                            <Modal.Header closeButton>
                              <Modal.Title>Update Category</Modal.Title>
                            </Modal.Header>
                            <Modal.Body>
                              <CategoryForm value={updatedName} setValue={setUpdatedName} handleSubmit={handleUpdate} />
                            </Modal.Body>
                            <Modal.Footer>
                              <Button variant="secondary" onClick={handleClose}>
                                Close
                              </Button>
                              <Button variant="primary" onClick={handleClose}>
                                Save Changes
                              </Button>
                            </Modal.Footer>
                          </Modal>
                          <Button variant='danger' className='ms-3' onClick={()=>handleDelete(c._id)}>Delete</Button>
                        </td>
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

export default CreateCategory 


