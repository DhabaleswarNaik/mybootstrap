import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";

function MyNavbar() {
return (
    <Navbar
        expand="lg"
        variant="dark"
        style={{ background: "linear-gradient(90deg, #3818d8ff 0%, #ec1fdeff 50%, #86A8E7 100%)" }}
    >
        <Container>
            <Navbar.Brand>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ91X8vGeWe3Uwb7AqPM6aqY8iUxKn-TnICw&s" alt="Brand Logo" style={{ height: "40px" }} />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="menu-section" />
            <Navbar.Collapse id="menu-section">
                <Nav className="ms-auto">
                    <Nav.Link href="#home">Home</Nav.Link>
                    <Nav.Link href="#about">About</Nav.Link>
                    <Nav.Link href="#contact">Contact</Nav.Link>
                    <NavDropdown title="Categories" id="categories-dropdown">
                        <NavDropdown.Item href="#sci-fi">Sci-fi</NavDropdown.Item>
                        <NavDropdown.Item href="#horror">Horror</NavDropdown.Item>
                        <NavDropdown.Item href="#comedy">Comedy</NavDropdown.Item>
                        <NavDropdown.Divider />
                        <NavDropdown.Item href="#thriller">Thriller</NavDropdown.Item>
                    </NavDropdown>
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>
);
}

export default MyNavbar;
