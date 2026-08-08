import { useState, useEffect } from 'react'
import {TodoProvider} from './contexts'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoItem from './components/Todoitem'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos((prev) => [{id: Date.now(), ...todo}, ...prev])
  }

  const updatedTodo = (id, todo) => {
    setTodos((prev) => prev.map((eachVal) => (eachVal.id === id ? todo : eachVal)))

    // prev.map((eachVal) => {
    //   if (eachVal.id === id) {
    //     todo
    //   } else {
    //     eachVal
    //   }
    // }) 
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((eachval) => eachval.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((eachVal) => eachVal.id === id ? {...eachVal, completed: !eachVal.completed} : eachVal))
  }

  /// getItems from localStorage
  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))    // from the loacal storage we always get the values in 'string' format, so there we convert the string into JSON format beacuse JSON preserve the structure. / when we getItem, we need only the key name.

    if (todos && todos.length > 0) {
      setTodos(todos)      // there we update the state when we getItem form localStorage or/ refresh the page
    }
  }, [])
  
  /// setItems in localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))    // we store or setItem in localStorage only in 'String' format. / JSON.stringify() convert the objects or arrays into string / when we setItem we give 'key & value' pairs 
  }, [todos])
  


  return (
    <TodoProvider value={{todos, addTodo, updatedTodo, deleteTodo, toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider> 
  )
} 

export default App

/// note: 
/// map() -> if we using map() in any array then we can access the all elements of that array, After that we can using loops in that all elements.


/// Q. => why we are using filter() for remove somethng, not using map()
// Ans - Because filter() can remove the elements form any array with the conditions but, map() can modify the data or aaray can't remove the elements.


/// filter() -> it access all the elements in a array
//           -> ✅ Returns a new array.
//           -> ✅ Does not modify the original array.
//           -> ✅ Keeps elements only when the callback returns true.
//           -> ❌ Removes elements when the callback returns false.


/// map() => 
// ✅ Returns a new array.
// ✅ Does not modify the original array.
// ✅ Returns an array with the same length as the original array.
// ✅ Executes the callback function once for each element.
// ✅ Used to transform or change every element.
// ✅ The callback receives 3 arguments:
// element → Current value
// index → Position of the current element
// array → Original array
// ✅ Whatever you return from the callback becomes an element in the new array.
// ❌ You cannot skip elements with map(). If you want to remove elements, use filter().