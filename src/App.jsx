import { useState } from 'react'
import Die from "./component/Die.jsx"
import {nanoid} from "nanoid"
import './App.css'

function App() {

  const [die, setDie] = useState(generateDie());

  const allHeld = die.every(d => d.held);
  const allSameValue = die.every(d => d.value === die[0].value);
  const hasWon = allHeld && allSameValue;


   function newGame() {
    setDie(generateDie());
  }


  function generateDie(){
    return new Array(10)
              .fill(0)
              .map(
                 ()=> ({ 

                  id:nanoid(), 
                  value: Math.ceil(Math.random()*6), 
                  held:false 

                }) 
                
                )
  }


  function handleDiceHold(id){
          setDie(
            die.map(
              (die)=>{

                die = die.id === id ? {...die, held: !die.held} : {...die}

                die.id === id ? console.log(die) : null

                return die;
                
              }
            )
          )
  }


  function regenerateDiceNumber(){

    setDie(
      die.map(
        (die) => (

          !die.held ? {...die, value: Math.ceil(Math.random() * 6)} : {...die}

        )
      )
    )

  }


  let dieElements = die.map( 
    (die)=><Die key={die.id} id={die.id} held={die.held} handleDiceHold={()=> handleDiceHold(die.id)} value={die.value} />
  );

  

  return (
    <>
      {hasWon && <h2>You Won!</h2>}
      {dieElements}

      {/* <button onClick={()=> regenerateDiceNumber()}>regenerate</button> */}
      <button onClick={hasWon ? newGame : regenerateDiceNumber}>
        {hasWon ? "New Game" : "Roll"}
      </button>
    </>
  )
}

export default App
