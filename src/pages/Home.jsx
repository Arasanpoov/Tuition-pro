import React from "react";
import { Carousel } from "react-bootstrap";
// import './Home.css';
 // We'll use this for custom styling

function Home() {
  return (
    <div>
      <Carousel fade >
        <Carousel.Item>
          <div className="carousel-img img1">
            <div className="overlay-text abc ">
              <h1 className="m-1 ab">Unlock Your Child’s  True<br />
               Potential</h1>
              <p className="w-50 p-2 dd">Parents want the best for their children. This phrase br assures them that your tuition will bring out the best version of their child</p>
              <button type="button " className="btn btn-dark w-20 ">Find Your Tutor</button>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item>
          <div className="carousel-img img2 ">
            <div className="overlay-text abc ">
              <h1 className="m-1 ab">Learn New Skills</h1>
              <p className="w-50 p-2 dd">Many coaching centres talk about “better grades”; you signal an added layer—practical competencies that last beyond exams.</p>
              <button type="button " className="btn btn-dark  w-20">Find Your Tutor</button>
            </div>
          </div>
        </Carousel.Item>

        <Carousel.Item >
          <div className="carousel-img img3 ">
            <div className="overlay-text abc">
              <h1 className="m-1 ab">Become a Teacher</h1>
              <p className="w-50 p-2 dd">An invitation or call-to-action for individuals who want to start or grow a career in teaching—especially within your tuition center or online education platform</p>
              <button type="button " className="btn btn-dark w-20 ">Find Your Tutor</button>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
}

export default Home;