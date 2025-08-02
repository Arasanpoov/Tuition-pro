import React, { useState } from "react";
import { Container, Row, Col, Card, Modal, Button } from "react-bootstrap";

function Subjects() {
  const images = [
    "/images/img-1.jpg",
    "/images/img-2.jpg",
    "/images/img-3.jpg",
    "/images/img-4.jpg",
    "/images/img-5.jpg",
    "/images/img-6.jpg",
    "/images/img-7.jpg",
    "/images/img-8.jpg",
    "/images/img-9.jpg",
    "/images/img-10.jpg",
    "/images/img-11.jpg",
    "/images/img-12.jpg",
  ];

  const subjects = [
    "HTML",
    "CSS",
    "PYTHON",
    "JS",
    "JAVA",
    "REACT",
    "SQL",
    "PHP",
    "BOOTSTRAP",
    "C",
    "C++",
    "JQUERY",
  ];

  const videos = [
    "//www.youtube.com/embed/HcOc7P5BMi4?si=OtQvOocJuSf8YsCy",
    "https://www.youtube.com/embed/SqcY0GlETPk?si=A7O8fuIKR0rdITgA",
    "//www.youtube.com/embed/6i3EGqOBRiU?si=pIlckw1O_9Qht6B3",
    "https://www.youtube.com/embed/2Ji-clqUYnA",
    "https://www.youtube.com/embed/eIrMbAQSU34",
    "https://www.youtube.com/embed/SqcY0GlETPk?si=A7O8fuIKR0rdITgA",
    "//www.youtube.com/embed/yPasq39n8fY?si=0ogkvzpZAFJmadB0",
    "//www.youtube.com/embed/2s6mIboARCM?si=eQboSmkwfEtAp5Wz",
    "//www.youtube.com/embed/eow125xV5-c?si=yX0_TUA1sJM0kWfp",
    "//www.youtube.com/embed/EjavYOFoJJ0?si=4T0maAaq72iBAiHu",
    "//www.youtube.com/embed/oOmbSpOzvYg?si=tco7yVZFmFiL5qOF",
    "//www.youtube.com/embed/aN8V-Ah2y4Q?si=ne-nxYj4YQE_W7Vx",
  ];

  const websites = [
    "https://www.w3schools.com/html/",
    "https://www.w3schools.com/css/",
    "https://www.python.org/",
    "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    "https://www.oracle.com/java/",
    "https://reactjs.org/",
    "https://www.mysql.com/",
    "https://www.php.net/",
    "https://getbootstrap.com/",
    "https://en.wikipedia.org/wiki/C_(programming_language)",
    "https://en.wikipedia.org/wiki/C%2B%2B",
    "https://jquery.com/",
  ];

  const [show, setShow] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const handleShow = (index) => {
    setSelectedSubject(index);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedSubject(null);
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Subjects</h2>
      <Row className="g-4">
        {images.map((imgSrc, index) => (
          <Col key={index} xs={12} sm={6} md={3}>
            <Card className="h-100 shadow text-center">
              <Card.Body className="d-flex flex-column align-items-center">
                <img
                  src={imgSrc}
                  alt={subjects[index]}
                  className="rounded-circle mb-3"
                  onClick={() => handleShow(index)}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    border: "3px solid #dee2e6",
                    cursor: "pointer",
                  }}
                />
                <Card.Title>{subjects[index]}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal for Link Display */}
      <Modal show={show} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{subjects[selectedSubject]}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-start">
          {selectedSubject !== null && (
            <div>
              <p>
                <strong>Video Tutorial:</strong>{" "}
                <a
                  href={
                    videos[selectedSubject].startsWith("http")
                      ? videos[selectedSubject]
                      : "https:" + videos[selectedSubject]
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {videos[selectedSubject]}
                </a>
              </p>
              <p>
                <strong>Website:</strong>{" "}
                <a
                  href={websites[selectedSubject]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {websites[selectedSubject]}
                </a>
              </p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Subjects;
