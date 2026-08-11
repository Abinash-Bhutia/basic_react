import {createSlice, nanoid} from '@reduxjs/toolkit';

const initialState = {                             // initialState: it defines the starting data/state of your Redux application.
    todos: [{id: 1, text: "Hello World!!"}]
}

export const todoSlice = createSlice({          // createSlice() is used to create a Redux slice. It contains => name, initialState, reducers
    name: 'todo',
    initialState,
    reducers: {                               // A reducer is a function that defines how the state should change.
        addTodo: (state, action) => {        // 'state' represents the current data stored in Redux.
            const todo = {                  // An 'action' is an instruction/message sent to Redux telling it what happened or what you want to do.
                id: nanoid(), 
                text: action.payload      // payload is the data you send with an action.
            }
            state.todos.push(todo)      // This adds the new todo to the Redux state.
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => 
                todo.id !== action.payload
            )
        }
    }
})  

export const {addTodo, removeTodo} = todoSlice.actions

export default todoSlice.reducer


// Notes: (Redux toolKit)
// Redux Slice: A Redux slice is a small section of the Redux store that contains the state, reducers, and actions related to one specific feature.
// initialState: it defines the starting data/state of your Redux application.
// reducer: A reducer is a function that defines how the state should change.
// state: it represents the current data stored in Redux.
// action: An action is an instruction/message sent to Redux telling it what happened or what you want to do.
// Payload = Data carried by the action.
// useDispatch(): it is a React-Redux hook that gives you the dispatch function.
// dispatch(): it is used to send an action to Redux.
// useSelector(): it is used to read data from the Redux store.
// nanoid(): it is a function from Redux Toolkit that generates a unique ID.