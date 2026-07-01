import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    todo: JSON.parse(localStorage.getItem('todoos')) || []
}

const todoSlice = createSlice({
    name: 'todo',
    initialState,

    reducers: {
        addTodo: (state, action) => {
          state.todo.push({
                id: Date.now(),
                text: action.payload,
                completed: false
            })
            localStorage.setItem('todoos',JSON.stringify(state.todo))
        },
        deleteTodo: (state, action) => {

            state.todo = state.todo.filter(
                item => item.id !== action.payload
            )
        },
        toggleTodo: (state, action) => {
            const todo = state.todo.find(
                item => item.id === action.payload
            )
            if(todo){
                todo.completed = !todo.completed
            }
        }
    }
})

export const {addTodo,deleteTodo,toggleTodo,updateTodo} = todoSlice.actions
export default todoSlice.reducer