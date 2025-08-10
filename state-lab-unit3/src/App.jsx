import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [team, setTeam] = useState([])
  const [money, setMoney] = useState(100)

  const [zombieFighters, setFighter] = useState([
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png',
  },
])



const totalStrength = team.reduce((sum, fighter) => {
    return sum + (fighter.strength);
  }, 0);


 
const totalAgility = team.reduce((sum, fighter) => {
    return sum + (fighter.agility);
  }, 0);


// Add fighter function: 
function handleAddFighter(fighter){
  team.push(fighter)
  console.log(team)
  // const tempArray=[];
  // for (let index = 0; index < zombieFighters.length; index++) {
  //   const element = zombieFighters[index];
  //   if(element.id ==  fighter.id){
  //     continue;
  //   }
  //   tempArray.push(element);
  // }
  // setFighter(tempArray);
  const temp = zombieFighters.filter(element => element.id != fighter.id);
  setFighter(temp);




  if(money >= fighter.price){
    setMoney(money-fighter.price);
  }else{
    console.log('Not enough money')
  }
  

}
function handleRemoveFighter(fighter){

   
  const temp = team.filter(element => element.id != fighter.id);
  setTeam(temp);


  //  const tempArray=[...zombieFighters + fighter];
  // setFighter(tempArray);
  zombieFighters.push(fighter);

  setMoney(money+fighter.price);

}


  return (
    <>
    <ul>
    {zombieFighters.map((fighter)=> {
      return (
      <>
      <li>
      <p>The name: {fighter.name}</p>
      <p>Price: {fighter.price}</p>
      <p>Agility: {fighter.agility}</p>
      <p>Strength: {fighter.strength}</p>
        <img src={fighter.img} />  
      </li>
      <button onClick={()=>handleAddFighter(fighter)}>Add Fighter</button>
      <p>Current money available: {money}</p>
      <hr />
      </>
    )}
    )}

    </ul>
    <h2>The team</h2>
    {team.length == 0 &&
      <p>Pick some team members!</p>
    }
    <h3>Total strength : {totalStrength}</h3>
    <h3>Total agility : {totalAgility}</h3>
    <ul>
    {team.map((fighter)=> {
      return (
      <>
      <li>
      <p>The name: {fighter.name}</p>
      <p>Price: {fighter.price}</p>
      <p>Agility: {fighter.agility}</p>
      <p>Strength: {fighter.strength}</p>
        <img src={fighter.img} />  
       <button onClick={()=>handleRemoveFighter(fighter)}>Remove Fighter</button>

      </li>
      <hr />
      </>
    )}
    )}

    </ul>
    
    </>
  )
}

export default App
