import React from "react";
import { Container, Row, Col, Form, Button, Card, Image } from "react-bootstrap";

function Contact() {
  return (
    <div className="py-5 bg-light">
      <Container style={{ maxWidth: "900px" }}>
        <Card className="shadow-lg border-0">
          <Card.Body className="p-4">
            <Row>
              {/* Left Column: Form */}
              <Col md={7}>
                <h2 className="text-center fw-bold mb-4">Contact Us</h2>
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Enter your email" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control type="text" placeholder="Enter your phone number" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>City</Form.Label>
                    <Form.Control type="text" placeholder="Enter your city" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Course Type</Form.Label>
                    <Form.Select>
                      <option>Select course type</option>
                      <option value="tuition">Tuition</option>
                      <option value="courses">Courses</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Select Course</Form.Label>
                    <Form.Select>
                      <option>Select course</option>
                      <option value="python">Python</option>
                      <option value="java">Java</option>
                      <option value="sql">SQL</option>
                      <option value="react">React</option>
                      <option value="js">JavaScript</option>
                      <option value="c">C</option>
                      <option value="cpp">C++</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="Write your message..." />
                  </Form.Group>

                  <div className="text-center">
                    <Button variant="primary" type="submit">
                      Submit
                    </Button>
                  </div>
                </Form>
              </Col>

              {/* Right Column: Image */}
              <Col md={5} className="d-none d-md-block">
                <Image
                  src="/images/contactimg.jpg" // Replace with your image path
                  alt="Contact"
                  fluid
                  rounded
                  style={{ height: '100%', objectFit: 'cover' }}
                />
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default Contact;
