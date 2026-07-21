import { useState, useCallback } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [noAllowed, setNoAllowed] = useState(false)
  const [charecters, setCharecters] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(noAllowed) str += "0123456789"
    if(charecters) str += " ! @ # $ % ^ & * ( ) - _ = + [ ] { } \ | ; : '  , . < > / ? ` ~ "

    

  }, [length, noAllowed, charecters, setPassword])

  return (
    <>
     <h1 className='text-4xl text-center text-white'>Password Generator</h1>
    </>
  )
}

export default App

/// -----Notes: ------
// useCallback Hook => updates (recreates) the function only when one of its dependencies changes. 
//                  => Or means it's only update the function using dependesies
//                  => there Dependency doesn't change → Same function is reused.
//                  => remembers a function