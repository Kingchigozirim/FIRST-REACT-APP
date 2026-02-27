// Importing React library to use JSX and create React components
import React from 'react';

// Importing Bootstrap CSS for styling components
import 'bootstrap/dist/css/bootstrap.min.css';

// Importing specific components from react-bootstrap for UI elements
import { Navbar, Container, Nav, Card, Row, Col } from 'react-bootstrap';

// Defining the main functional component of the app
function App() {
  return (
    <>
      {/* React fragment used to wrap multiple elements without adding extra nodes to the DOM */}
      <div className="App">
        {/* Navbar Section */}
        {/* Using Bootstrap Navbar component with dark background and dark variant */}
        <Navbar bg="dark" variant="dark">
          <Container>
            {/* Navbar brand/logo that links to home */}
            <Navbar.Brand href="#">My React App</Navbar.Brand>
            {/* Navigation links aligned to the left */}
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Main Heading */}
        {/* Centered heading with top margin using Bootstrap classes */}
        <h1 className="text-center mt-4">Welcome to My App</h1>

        {/* Cards Section */}
        {/* Using a Bootstrap Container to provide proper spacing */}
        <Container className="mt-4">
          <Row>
            {/* Column 1 with Card */}
            <Col md={4}>
              <Card>
                <Card.Body>
                  {/* Card title */}
                  <Card.Title>Card 1</Card.Title>
                  {/* Card description */}
                  <Card.Text>This is the first card.</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Column 2 with Card */}
            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card 2</Card.Title>
                  <Card.Text>This is the second card.</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            {/* Column 3 with Card */}
            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Card 3</Card.Title>
                  <Card.Text>This is the third card.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

// Exporting the App component so it can be used in index.js
export default App;