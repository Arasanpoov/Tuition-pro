import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import './becometeacher.css';

function BecomeTeacher() {
  return (
    <div className="py-5">
      <Container>
        <h2 className="text-center fw-bold mb-5">Become a Teacher</h2>
        <Row className="g-5">
          
          {/* Left Column */}
          <Col md={6}>

            {/* How It Works */}
            <Row className="align-items-center mb-5">
              <Col xs={4}>
                <Image
                  src="/images/becimg1.jpg"
                  alt="How It Works"
                  rounded
                  fluid
                />
              </Col>
              <Col xs={8}>
                <h4 className="fw-bold mb-4">How It Works</h4>
                <ul className="text-muted ps-3 mb-0" style={{ lineHeight: '2' }}>
                  <li>Create your teacher profile</li>
                  <li>Get verified by our team</li>
                  <li>List subjects & availability</li>
                  <li>Start receiving student requests</li>
                  <li>Set your own pricing</li>
                  <li>Manage your calendar</li>
                  <li>Receive secure payments</li>
                </ul>
              </Col>
            </Row>

            
            <Row className="align-items-start mt-4">
              <Col xs={6} className="pe-2">
                <h4 className="fw-bold mb-4">Benefits</h4>
                <ul className="text-muted mb-0" style={{ lineHeight: '2' }}>
                  <li>Flexible teaching schedule</li>
                  <li>Earn from anywhere</li>
                  <li>Access to teaching tools</li>
                  <li>Build your personal brand</li>
                  <li>Grow your tutoring business</li>
                  <li>Work with global students</li>
                  <li>Dedicated teacher dashboard</li>
                </ul>
              </Col>
              <Col xs={6} className="ps-1 d-flex align-items-center">
                <Image
                  src="/images/becomimg2.jpg"
                  alt="Benefits"
                  rounded
                  fluid
                  style={{
                    maxWidth: '100%',
                    height: '300px',
                    objectFit: 'cover'
                  }}
                />
              </Col>
            </Row>
          </Col>

         
          <Col md={6} className="d-flex justify-content-center align-items-center">
            <Image
              src="/images/onlineimg1.jpg"
              alt="Join as Teacher"
              fluid
              rounded
              className="shadow"
              style={{ maxHeight: '550px', width: '100%', objectFit: 'cover' }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default BecomeTeacher;
