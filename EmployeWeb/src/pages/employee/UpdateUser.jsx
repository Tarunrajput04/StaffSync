import React, { useEffect } from "react";
import "./UpdateUser.css";
import { useState } from "react";
import { Button,Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
const UpdateUser = () => {
  const navigator = useNavigate();
  const {id}=useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(()=>{
    const fetchEmployee = async()=>{
      try {
        const response = await fetch(`http://localhost:8080/api/employee/${id}`); 
        const data = await response.json();
        setFormData(data);
      } catch (error) {
        console.error("Error fetching user:",error.message);
        
      }
    }
    fetchEmployee();
  },[id]);

  const handleSubmit = async (e)=> {
    e.preventDefault();

    try {
      const response  = await fetch(`http://localhost:8080/api/employee/${id}`,{
        method:'PATCH',
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify(formData)
      });
      console.log(response);
      
      const data = await response.json();
      console.log("user updated:",data);
      navigator(`/`);
      

    } catch (error) {
      console.error("Error updating user:",error.message);
    }
  }

  return (
    <>
      <div className="center-form">
        <h1>Update Employee</h1>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formBasicName" className="mb-3">
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Form.Group controlId="formBasicEmail" className="mb-3">
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Form.Group controlId="formBasicPhone" className="mb-3">
            <Form.Control
              type="text"
              name="phone"
              placeholder="Enter your phone"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Form.Group controlId="formBasicDepartment" className="mb-3">
            <Form.Control
              type="text"
              name="department"
              placeholder="Enter your department"
              value={formData.department}
              onChange={handleInputChange}
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100">
  Update Employee
</Button>

        </Form>
      </div>
    </>
  );
};

export default UpdateUser;
