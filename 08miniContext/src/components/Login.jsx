import React, {useState, useContext} from 'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    // this is for access the data or values
    const {setUser} = useContext(UserContext)

    // values are updated
    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username, password})
    }

  return (
    <div>
        <h2>Login</h2>
        <input type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)} 
        placeholder='username' />
        <br />
        <input type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
        placeholder='password' />
        <br />
        <br />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login

// --- notes:
// --- Explain:-
/// const {setUser} = useContext(UserContext)
// 
// UserContext →  we create a cotext or a global variable.
// useContext(UserContext) →  this hook access the context values or read the context.
// const { setUser } = ... →  there we access the 'setUser' function from the created 'context' or 'UserContext'.
// setUser(...) →  again through calling setUser() we can update the values.
// Any component using useContext(UserContext) immediately sees the updated data or values


// --- notes:
// --- useContext() => it is a React Hook that lets a component access shared data from a Context without passing props through every intermediate component.


// --- notes:
// e.target.value => It is used to get the current value of an input field.

// handleChange() => It contains information about what happened (click, typing, submit, etc.).



///--- these both are same syntax
/// const {setUser} = useContext(UserContext)
///--or
/// const context = useContext(UserContext)
/// context.setUser
//
///-- after this we can call the 'setUser()' for update the values.
//
//then, const {user} = useContext(UserContext)
// console.log({user.username})
// this is for read or show the updated values

