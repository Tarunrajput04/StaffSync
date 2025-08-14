import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
// import Dashboard from './Dashboard';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const navigator=useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/all-employee");
        const data = await response.json();
        // const data = await response.json();
        // console.log("API response:", data);

        setEmployees(data);
      } catch (error) {
        console.error("Error fetching the employees:", error.message);
      }
    };

    fetchEmployees();
  }, []);

  const handleDelete = async(employeeId)=>{
    try{
      const response = await fetch(`http://localhost:8080/api/employee/${employeeId}`,{
        method:"DELETE",
      })

      if(response.ok){
        setEmployees((e)=>(
          e.filter((employee)=> employee.id!==employeeId)
        ))
      }
    }catch(error){
      console.error("Error deleting employee:",error.message);
    }
  }

  const handleUpdate=(employeeId)=>{
    navigator(`/employee/${employeeId}`);  
  }

  return (
    <>
      <Container className="mt-5">
        <Row>
          <Col>
            <h1 className="text-center">Employees</h1>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.phone}</td>
                    <td>{employee.department}</td>
                    <td>
                      <Button variant="outline-secondary" onClick={()=>handleUpdate(employee.id)} className="me-2">Update</Button>
                      <Button variant="outline-danger" onClick={()=>handleDelete(employee.id)}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
