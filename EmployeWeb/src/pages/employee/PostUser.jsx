import { Button, Form } from "react-bootstrap";
import "./PostUser.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PostUser = () => {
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

  

  const navigator = useNavigate();
  const handleSubmit =async (e)=>{
    e.preventDefault();
    console.log("formdata -> " ,formData);
    try {
      const reponse = await fetch("http://localhost:8080/api/employee",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(formData)
        
        
      });
      console.log(reponse);
      
      const data = await reponse.json();
      console.log("employee created",data);
      navigator("/");
      
    } catch (error) {
      console.log("Eroor while creating employee",error.message);
    }    
  }

  return (
    <>
      <div className="center-form">
      <h1>Post New Employee</h1>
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
          Post Employee
        </Button>
      </Form>
    </div>
    </>
  );
};

export default PostUser;
 