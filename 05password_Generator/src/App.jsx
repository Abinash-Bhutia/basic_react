import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [noAllowed, setNoAllowed] = useState(false)
  const [charecters, setCharecters] = useState(false)
  const [password, setPassword] = useState("")

  /// useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(noAllowed) str += "0123456789"
    if(charecters) str += " ! @ # $ % ^ & * ( ) - _ = + [ ] { } \ | ; : '  , . < > / ? ` ~ "

    /// password generator method logic
      for(let i=1; i<=length; i++){
        let char = Math.floor(Math.random() * str.length + 1)

        pass += str.charAt(char)
      }
      setPassword(pass)

  }, [length, noAllowed, charecters, setPassword])


  ///--- copy to the clipboard the output
  const copyPasswordToClipBoard = useCallback(() => {
     // ---use of useRef
     passwordRef.current?.select();
     passwordRef.current?.setSelectionRange(0, 101);

     // it's copy the output (window obj only use in react not in nod.js, because next.js work in servers & there window obj is not present)
    window.navigator.clipboard.writeText(password)
  },[password])


  /// useEffect()
  /// there we run the passwordGenerator() function
  useEffect(() => {
    passwordGenerator()
  }, [length, noAllowed, charecters, passwordGenerator])

  return (
    <>
     <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-700 text-orange-500'>
      <h1 className='text-white text-center'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 my-3'>

        <input type="text"  value={password} 
        className='outline-none w-full py-2 px-3 bg-white font-semibold' 
        placeholder='Password' 
        readOnly
        //there we pass the refrence of useRef hook
        ref = {passwordRef} /> 

        <button className='outline-none bg-blue-700 text-white px-4 py-2 shrink-0 hover:bg-blue-800'
        onClick={copyPasswordToClipBoard}>copy</button>
      </div>

      <div className="flex text-sm gap-x-2">

        <div className="flex items-center gap-x-1">
          <input type="range" min={6} max={100} value={length}
          className='cursor-pointer'
          onChange={(e) => {setLength(e.target.value)}} />
          <label>Length: {length}</label>
        </div>
        
        <div className="flex items-center gap-x-1">
          <input type="checkbox" defaultChecked={noAllowed} id='numberInput' 
          onChange={() => setNoAllowed((prev) => !prev)}/>
        <label htmlFor="numberInput">Numbers</label>
        </div>
        
        <div className="flex items-center gap-x-1">
          <input type="checkbox" defaultChecked={charecters} id='charInput' 
          onChange={() => setCharecters((prev) => !prev)}/>
        <label htmlFor="charInput">Charecters</label>
        </div>
      </div>
     </div>
    </> 
  )
}

export default App


/// -----Notes: ------
// useCallback Hook => updates (recreates) the function only when one of its dependencies changes. 
//                  => Or means it's only update the function using dependesies
//                  => there Dependency doesn't change → Same function is reused.
//                  => remembers the function or store in cache or store in memory

///----useEffect()----
// => It is used to perform side effects (such as API calls, timers, event listeners, or DOM updates) after a React component renders, and it lets you control when those effects run using the dependency array.

// Syntax                          -- runs
//useEffect(() => {})	                After every render
//useEffect(() => {}, [])	            Only once when the component mounts
//useEffect(() => {}, [count])	      When count changes


/// Component mount means:-
//A component is created and displayed on the screen for the first time.