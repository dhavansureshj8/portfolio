import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Dhavan S </span>
            from <span className="purple"> Hassan, India.</span>
            <br />
            I am currently in my 7th semester of engineering.
            <br />
            I have completed certifications in Google UX Design Professional from Coursera and Full Stack Development from Udemy.
            <br />
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Piano
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
            <li className="about-activity">
              <ImPointRight /> Cooking 
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            <br></br>
            "You build your own momemtum!"{" "}
          </p>
          <footer className="blockquote-footer">Dhavan S</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
