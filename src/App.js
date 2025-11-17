import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Bootstrap from './components/bootstrap.js';  
import MyCard from './components/Card.js';
import Grid from './components/Grid.js';
import MyNavbar from './components/Navbar.js';
import DynamicModals from './components/Modals.js';
import UserProfile from './components/AsyncState.js';
function App() {
  return (
    <div>
      <header className="bg-white text-center p-3">
        <UserProfile/>
        {/*<MyNavbar /><br />
        <h1>Welcome to My Bootstrap App</h1>
        <br />
        <DynamicModals />
        <br />
        <Bootstrap /> 
        <br />
        <MyCard />
        <br />
        <Grid />*/}
      </header>
    </div>
  );
}

export default App;
