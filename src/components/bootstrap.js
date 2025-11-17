import React from "react";
import Button from "react-bootstrap/Button";
import Buttongroup from "react-bootstrap/ButtonGroup";
import ButtonToolbar from "react-bootstrap/ButtonToolbar";
import Alert from "react-bootstrap/Alert";
import Table from "react-bootstrap/Table";

export default class Bootstrap extends React.Component {
  render() {
    const colors = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'light', 'dark'];
    return (
      <div >
       <ButtonToolbar>
      <Buttongroup size="lg" className="mb-2">
      <Button variant="primary">Primary</Button>
      <Button variant="outline-secondary">Secondary</Button>
      <Button variant="outline-success">Success</Button>
      <Button variant="outline-warning">Warning</Button>
      <Button variant="danger">Danger</Button>
      </Buttongroup>
      <Buttongroup size="sm">
      <Button variant="info">Info</Button>
      <Button variant="light">Light</Button>
      <Button variant="dark">Dark</Button>
      <Button variant="link">Link</Button>
      </Buttongroup>
      </ButtonToolbar>
      {colors.map((color) => (
        <Alert key={color} variant={color}>
        <strong>{color} </strong>Alert<Alert.Link >Link</Alert.Link>
        </Alert>
      ))}
      <Table striped bordered hover variant="warning" responsive style={{width:"600px"}}>
      <thead>
        <tr>
        <th rowSpan="2">#</th>
        <th colSpan="2">Name</th>
        <th rowSpan="2">Mail</th>
        </tr>
        <tr>
        <th>First Name</th>
        <th>Last Name</th>
        </tr>
      </thead>
      <tbody>
        <tr >
        <td>1</td>
        <td>Mark</td>
        <td>spencer</td>
        <td>mark@mail</td>
        </tr>
        <tr>
        <td>2</td>
        <td>Jacob</td>
        <td>patel</td>
        <td>jacob@mail</td>
        </tr>
        <tr>
        <td>3</td>
        <td>Larry</td>
        <td>page</td>
        <td>larry@mail</td>
        </tr>
        <tr>
        <td>4</td>
        <td>John</td>
        <td>doe</td>
        <td>john@mail</td>
        </tr>
      </tbody>
      </Table>
      </div>
      
    );
  }
}
