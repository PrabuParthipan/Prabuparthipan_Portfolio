import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import stackoverflow from "../../Assets/Projects/stackoverflow.png";
import Weatherapp from "../../Assets/Projects/Weatherapp.png";
import amazonclone from "../../Assets/Projects/amazonclone.png";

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
              imgPath={Weatherapp}
              isBlog={false}
              title="Weathernow"
              description="A clean and responsive weather application that displays current weather conditions and forecasts for any city worldwide. Users can search for locations, view detailed weather information including temperature, humidity, and wind speed"
              ghLink="https://github.com/PrabuParthipan/Weathernow.git"
              demoLink="https://weatherrrrnow.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={amazonclone}
              isBlog={false}
              title="Amazonclone"
              description="An Amazon clone web application built with a simple interface that showcases a few products, providing core e-commerce features such as adding items to the cart, deleting items from the cart, and creating a user profile for a personalized shopping experience."
              ghLink="https://github.com/PrabuParthipan/Prabuparthipan_Portfolio.git"
              demoLink="https://prabuparthipan-portfolio.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={stackoverflow}
              isBlog={false}
              title="Stackoverflow"
              description="A Stack Overflow clone web application designed with a simple user interface that replicates the core Q&A experience. Users can search for questions, view relevant results, and access answers, with a redirect to the original Stack Overflow page for complete details."
              ghLink="https://github.com/PrabuParthipan/stackoverflow-search-app.git"
              demoLink="https://stackoverflowwclonee.netlify.app/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
