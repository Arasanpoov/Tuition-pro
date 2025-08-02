import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import './Courses.css';

const courseData = [
  {
    title: "Language",
    subtitle: "Basic to advance",
    description: "Learn a foreign language by online native teacher and increase your employability.",
    image: "/images/courses img1.jpg",
    bgColor: "#FFE49C",
    accentColor: "#F9B300",
    isCircular: true
  },
  {
    title: "IIT-JEE",
    subtitle: "Mains to Advance",
    description: "Learn From best teachers from home at anytime at affordable prices.",
    image: "/images/courses img2.jpg",
    bgColor: "#FFD6B5",
    accentColor: "#FF782C",
    isCircular: true
  },
  {
    title: "Coding / Programming",
    subtitle: "Basic to advance",
    description: "Find the best tutor for coding and programming classes at affordable prices.",
    image: "/images/courses img3.jpg",
    bgColor: "#C9FFE4",
    accentColor: "#00DD6A",
    isCircular: false
  },
  {
    title: "Curricular Activities",
    subtitle: "Basic to advance",
    description: "Get online Interactive extra curricular classes with best trainer.",
    image: "/images/courses img4.jpg",
    bgColor: "#E2E6FF",
    accentColor: "#3366FF",
    isCircular: true
  }
];

const Courses = () => {
  return (
    <Container className="py-5">
      <Row className="g-4">
        {courseData.map((course, index) => (
          <Col md={6} key={index}>
            <div
              className="custom-card p-4 d-flex justify-content-between align-items-center rounded-4"
              style={{ backgroundColor: course.bgColor }}
            >
              <div className="text-section">
                <h6 style={{ color: course.accentColor }} className="fw-semibold mb-2">
                  {course.subtitle}
                </h6>
                <h3 className="fw-bold">{course.title}</h3>
                <p className="text-muted mb-4">{course.description}</p>
                <Button style={{ backgroundColor: course.accentColor, border: "none" }}>
                  Explore Now
                </Button>
              </div>

              <div className={`image-wrapper ${course.isCircular ? "circle-img" : "rounded-img"}`}>
                <img
                  src={course.image}
                  alt={course.title}
                  className="course-img"
                  style={{
                    borderRadius: course.isCircular ? "50%" : "12px"
                  }}
                />
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Courses;
