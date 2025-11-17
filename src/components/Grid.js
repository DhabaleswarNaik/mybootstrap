import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function Grid() {
  return (
    <Container fluid>
      <Row>
        <Col className="border bg-warning p-3" xs={4}>First column</Col>
        <Col className="border bg-info p-3" xs={4}>Second column</Col>
        <Col className="border bg-success p-3" xs={4}>Third column</Col>
      </Row>
       <Row>
        <Col className="border bg-warning p-3" sm>First </Col>
        <Col className="border bg-info p-3" sm>Second </Col>
        <Col className="border bg-success p-3" sm>Third </Col>
      </Row>
      <Row>
        <Col className="border bg-warning p-3" sm>Fourth </Col>
        <Col className="border bg-info p-3" sm>Fifth </Col>
        <Col className="border bg-success p-3" sm>Sixth </Col>
      </Row>
    </Container>
  );
}
