import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  ///----- using hooks = useState() - responssible for ui updation 
  // there 'counter' is a variable & 'setCounter' is a function who control the variable
  // no need using getElementId on every element, now every counter can update at a time 

  let [counter, setCounter] = useState(10)

  // let counter = 10

  const addValue = () => {
    // counter = counter + 1

    if(counter < 20)
    setCounter(counter + 1)      // there we using 'hoosks' the function

    // console.log("clicked", counter);
  }

  const removeValue = () => {
    if(counter > 0)
    setCounter(counter - 1)
  }
 
  /// fiber, reconsilation, virtual Dom 
  //--- React work on ui updation

  return (
    <>
     <h1>how much cover your React series</h1>
     <h2>Counter Value: {counter}</h2>

     <button onClick={addValue} >Add value: {counter}</button>
     <br />
     <button onClick={removeValue}>remove value: {counter}</button>
    </>
  )
}

export default App
