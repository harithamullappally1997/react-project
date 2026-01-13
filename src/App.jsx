import { useState, useReducer, useEffect } from 'react';
import './App.css';
import chef from "./images/chef.jpg";

function Header({name, year}) {
  return (
<header>
  <h1>{name}'s Kitchen</h1>
  <p>Copyright {year}</p>
</header>
  );
}

const items = [
  "Buggers",
  "Pizza",
  "Mac & Cheese",
  "soup"
];
const dishObjects = items.map((dish, i) => ({
  id : i,
  title: dish
}));
function Main( {dishes, openStatus, onStatus}) {
  return (
     <>
    <div>
      <button onClick={ () => onStatus(true)}>I Want to {openStatus ? "Close" : "Open"}!</button>
      <h2>Welcome to the Beautiful Restaurant!!! {openStatus ? "Open" : "Closed"}</h2>
    </div>
    <main>
      <img src={chef} height={200} alt="chef image"/>
    <ul>
     {dishes.map((dish) => (
      <li key={dish.id} style={{ listStyleType: "none"}}>{dish.title}</li>
     ))}
    </ul>
    </main>
    </>
  )
}

function App() {
// const [status, setStatus] = useState(true);
const [status, toggle] = useReducer(
  (status) => !status, true

);
useEffect( () => {
  console.log(`The Restaurant status is ${status ? "Open" : "Closed" }`)
}, [status]);
  return (
    <div>
      <h1>The Restaurant is currently {status ? "Open" : "Closed"}.</h1>
      <button onClick ={ toggle }>{ status ? "Close" : "Open"} Restaurant</button>
      
      <Header name="Haritha" year={new Date().getFullYear()}/>  {/* string "" and numbers */}
      <Main dishes={dishObjects} openStatus={status} onStatus={toggle}/>
    </div>
  );
}

export default App
