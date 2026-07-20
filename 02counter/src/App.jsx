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


    ////----------React Interview Questions---------

    /// Q=> if multiple time we add number in the counter at a time how much time it's add the numbers on 'click' time ?
    /// Ans=> there "useState()" sends the updates to 'Ui or varables' in a 'Batching' form

    // setCounter(counter + 1)         // Batching => Combining multiple state updates into a single render to improve performance,  through Fiber algorithm.
    // setCounter(counter + 1)        // so that's why these three are in a batching.  beacause these are same work 
    // setCounter(counter + 1)      

  
    ///----Solution---
    // when multiple state updates depend on the previous state, use the functional form.

    // setCounter((prevCounter) => prevCounter + 1)           // prevCounter = last Counter updated value
    // setCounter((prevCounter) => prevCounter + 1)          // so these are 'functional' form, not Batching
    // setCounter((prevCounter) => prevCounter + 1)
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
