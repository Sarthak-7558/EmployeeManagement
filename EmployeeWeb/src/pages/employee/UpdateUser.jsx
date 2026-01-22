import React, { useEffect, useState } from 'react'
import './UpdateUser.css'
import { useParams, useNavigate } from 'react-router-dom';
import Form from "react-bootstrap/Form"
import Button from "react-bootstrap/Button";

const UpdateUser = () => {

    const {id}=useParams();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: ""
  });

    
    const handleInputChange=(event)=>{
      const {name,value}=event.target;
      setFormData({
        ...formData,
        [name]: value,
      })
    }

    const handleSubmit=async (e)=>{
        e.preventDefault();

        try{
            const response= await fetch(`http://localhost:8080/api/employee/${id}`,
                {
                    method:"PATCH",
                    headers:{
                        "Content-type":"application/json",
                    },
                    body:JSON.stringify(formData),
                }
            );

            const data=await response.json();
            console.log("updated user",data);

            navigate('/');
        }
        catch(error){
            console.error("Error updating user",error.message);
        }
    }

    useEffect(()=>{
        const fetchEmployee=async()=>{
        try{
            const response=await fetch(`http://localhost:8080/api/employee/${id}`);
            const data=await response.json();
            setFormData(data);
            
        }
        catch(error){
            console.log("Error fetching employee",error.message);
        }
        }
        fetchEmployee();},[id]);

  return (
    <div className='centre-form'>
      <h1>Update Employee</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId='formBasicName'>
          <Form.Control 
          type='text'
          name='name'
          placeholder='Enter name'
          value={formData.name}
          onChange={handleInputChange}
          >
          </Form.Control>
        </Form.Group>

        <Form.Group controlId='formBasicName'>
          <Form.Control 
          type='email'
          name='email'
          placeholder='Enter email'
          value={formData.email}
          onChange={handleInputChange}
          >
          </Form.Control>
        </Form.Group>

        <Form.Group controlId='formBasicName'>
          <Form.Control 
          type='text'
          name='phone'
          placeholder='Enter phone no'
          value={formData.phone}
          onChange={handleInputChange}
          >
          </Form.Control>
        </Form.Group>

        <Form.Group controlId='formBasicName'>
          <Form.Control 
          type='text'
          name='department'
          placeholder='Enter Department'
          value={formData.department}
          onChange={handleInputChange}
          >
          </Form.Control>
        </Form.Group>

        <Button variant='primary' type='submit' className='w-100'>Edit Employee</Button>
      </Form>
    </div>
  )
}



export default UpdateUser
