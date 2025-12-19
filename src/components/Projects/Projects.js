import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import editor from "../../Assets/Projects/greyt.png";
import chatify from "../../Assets/Projects/hmtkal.png";
import bitsOfCode from "../../Assets/Projects/hmtcon.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="HMT Covention Center"
              description="Developed a comprehensive website for the HMT Conventional Center, featuring an online event registration system, user-friendly venue booking capabilities, and interactive maps and virtual tours. Implemented a content management system to streamline updates and maintenance."
              ghLink="https://dhavansureshj8.github.io/dummy/"
              demoLink="https://venerable-meerkat-000513.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="HMT Constructions"
              description="Developed a user-friendly and informative website for HMT Constructions, showcasing their portfolio of projects, highlighting their expertise in construction services, and providing easy access to contact information and project inquiries."
              ghLink="https://dhavansureshj8.github.io/dummy/"
              demoLink="https://hmt-com.preview-domain.com"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="GreyTech Academy"
              description="Designed an app that focuses on providing technical knowledge to senior citizens who, for various reasons, lack technical expertise and are often victims of scams. We also aim to improve their understanding of technology related to net banking, UPI transactions, content browsing, and more."
              ghLink="https://dhavansureshj8.github.io/dummy/"
              demoLink="https://classy-nougat-e5fab7.netlify.app/"              
            />
          </Col>

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
