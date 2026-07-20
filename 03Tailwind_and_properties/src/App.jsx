import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Card from './components/Card'

function App() {
  // const [count, setCount] = useState(0)

  let myObj = {
    username: "abhi",
    age: 21
  }

  let newArr = [1, 2, 3]

  return (
    <>
       {/* there we using the Tailwind css */}
        <h1 className='bg-green-400  text-black p-4 rounded-xl'>Tailwind CSS is Working!, Wow</h1>

        {/* <Card channel="chaiaurcode" someObj={newArr}/> */}
        <Card username="chaiaurcode" btnText="My Era"/>                {/* there we can pass the properties & values  */}
        <Card username="Abhi" />
    </>
  )
}

export default App
