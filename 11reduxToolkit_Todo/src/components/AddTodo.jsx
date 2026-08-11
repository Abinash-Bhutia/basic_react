import React, {useState} from 'react'
import {useDispatch} from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodo() {

  const [input, setInput] = useState('')
  const dispatch = useDispatch()            // useDispatch() is a React-Redux hook that gives you the 'dispatch' function.

  const addTodoHandler = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    dispatch(addTodo(input))           // dispatch() call the reducer and pass the values in store 
    setInput('')
  }

  return (
    <form onSubmit={addTodoHandler} className='space-x-3 mt-12'>
      <input type="text" className='bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out' 
      placeholder='Enter a Todo'
      value={input}
      onChange={(e) => setInput(e.target.value)}
      />

      <button type='submit'
      className='text-white bg-indigo-500 border-0 py-2 px-5 focus:outline-none hover:bg-indigo-700 rounded text-lg'>
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo  

// useDispatch(): it is a React-Redux hook that gives you the dispatch function.
// dispatch() make changes in store through using reducers.