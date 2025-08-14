import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <Navbar bg="primary" variant="dark" expand="md"> {/* expand="md" means collapse <768px */}
      <Container>
        <Navbar.Brand as={Link} to="/">EmployeeMgmtSystem</Navbar.Brand>

        {/* Hamburger button */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Collapsible nav items */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto"> {/* ms-auto pushes items to right */}
            <Nav.Link as={Link} to="/" className="nav-link">Employee</Nav.Link>
            <Nav.Link as={Link} to="/employee" className="nav-link">Post Employee</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
