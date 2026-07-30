import UserContextProvider from "./context/UserContextProvider";
import Login from "./components/Login";
import Profile from "./components/Profile";
import './App.css'

function App() {
 

  return (
    <UserContextProvider>
    <h1>Mini Context Project</h1>
    <Login />
    <Profile />
    </UserContextProvider>
  )
}

export default App

/// syntax for access the context => we need to wrap the components with <UserContextProvider>
