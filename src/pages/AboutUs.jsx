// src/pages/About.jsx (or AboutUs.jsx)
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

 // ✅ renamed import

function AboutUs() {
  return (
    <>
    <Container className="my-5">
      <Row className="align-items-center">
        <Col md={6}>
          <h2 className="mb-4">About Our Tutoring Platform</h2>
          <p>
            We aim to help every student unlock their full academic potential by
            connecting them with experienced and passionate tutors. Whether you're
            struggling in math, preparing for exams, or want to learn a new subject,
            we’re here for you.
          </p>
          <button className="btn btn-dark mt-3">Learn More</button>
        </Col>
        <Col md={6}>
          <img
            src=""
            alt="Tutoring"
            className="img-fluid rounded shadow"
          />
        </Col>
      </Row>

      {/* Use the imported content if needed */}
      {/* <AboutUsContent /> */}
    </Container>
    <Contact/>
     </>
  );
}

export default AboutUs;
