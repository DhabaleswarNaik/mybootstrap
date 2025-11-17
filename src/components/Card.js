import Card from 'react-bootstrap/Card';
import React from 'react';
import Button from 'react-bootstrap/Button';

export default class MyCard extends React.Component {
            clickhandler=()=>{
      alert("Added to Cart");
    }
    render() {

        return (
            <div style={{ display: "flex", gap: "2rem" }}>
                <Card style={{ width: "18rem" }} onClick={this.clickhandler}>
                    <Card.Img style={{width:"18rem"}}
                        variant="top" 
                        src="https://img.freepik.com/free-photo/pizza-pizza-filled-with-tomatoes-salami-olives_140725-1200.jpg"/>

                    <Card.Body>
                        <Card.Header>Pepperoni Pizza</Card.Header><br/>
                        <Card.Subtitle>Large, 12-inch</Card.Subtitle>
                        <Card.Text>
                            A delicious classic pepperoni pizza topped with extra cheese and fresh herbs. Perfect for lunch or dinner!
                        </Card.Text>
                        <Button variant="danger" style={{ width: '100%' }}>Add to Cart</Button>
                        <Card.Footer>Price: $12.99</Card.Footer>
                    </Card.Body>
                </Card>

                <Card style={{width:"18rem"}} onClick={this.clickhandler}>
                    <Card.Img style={{width:"18rem"}}
                        variant="top" 
                        src="https://images.unsplash.com/photo-1654074518423-750767f571a9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ja3RhaWxzJTIwYW5kJTIwbW9ja3RhaWxzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900"/>

                    <Card.Body>
                        <Card.Header>Mocktail</Card.Header><br/>
                        <Card.Subtitle>Refreshing Drink</Card.Subtitle>
                        <Card.Text>
                            A refreshing blend of fruits and herbs, served chilled. Perfect for a hot day!
                        </Card.Text>
                        <Button variant="primary" style={{ width: '100%' }}>Add to Cart</Button>
                        <Card.Footer>Price: $19.99</Card.Footer>
                    </Card.Body>
                </Card>

                <Card style={{width:"18rem"}} onClick={this.clickhandler}>
                    <Card.Header>Ice Cream</Card.Header><br/>
                    <Card.Body>
                        <Card.Img 
                        variant="top" 
                        src="https://i.pinimg.com/1200x/37/78/d7/3778d7d1be1cffaad3b35da51680218f.jpg"/><br/><br/>
                        <Button variant="success" style={{ width: '100%' }}>Add to Cart</Button><br/><br/>
                        <Card.Subtitle>Ice cream</Card.Subtitle>
                        <Card.Text>
                            Ice cream is a sweetened frozen food typically eaten as a snack or dessert. It is usually made from dairy products, such as milk and cream, and often combined with fruits or other ingredients and flavors.
                        </Card.Text>
                    </Card.Body>
                    <Card.Footer>Price: $11.99</Card.Footer>
                </Card>

                <Card style={{width:"18rem"}} onClick={this.clickhandler}>
                    <Card.Body>
                        <Card.Header>Tawa fried Podi Idli</Card.Header><br/>
                        <Card.Img 
                        variant="top" src="https://vaya.in/recipes/wp-content/uploads/2019/10/Idli-Podi-and-Podi-Idly.jpg"/><br/><br/>
                        <Card.Subtitle>South Idli</Card.Subtitle>
                        <Card.Text>
                            A delicious South Indian dish made from fermented rice and lentil batter, served with spicy podi (powder) for an extra kick!
                        </Card.Text>
                        <Button variant="warning" style={{ width: '100%' }}>Add to Cart</Button>
                        <Card.Footer>Price: $5.99</Card.Footer>
                    </Card.Body>
                    
                </Card>
            </div>
    );
  }
}
