import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

import { addTodo, deleteTodo, toggleTodo } from './service/todoSlice';
function TodoForm() {
    const dispatch = useDispatch()
    const todos = useSelector((state) => state.todos.todo)
    const [input, setInput] = useState('')
    const [search, setSearch] = useState('')
    const handleAdd = () => {

        const newi = todos.find((item)=> 
        item.text === input
        )

        if(newi){
            alert('already exists')
        }
        if (!input.trim()) return;

        dispatch(addTodo(input))
        setInput('')
    }

    const filtered = todos.filter((item) =>
        item.text.toLowerCase().includes(search.toLowerCase())
    )


    return (
        <div>


            <input type="text" placeholder='add to todo' value={input} onChange={(e) => setInput(e.target.value)} />
            <button onClick={handleAdd} style={{ marginRight: '20px' }}> add</button>
            
            <input type="text" placeholder='search' value={search} onChange={(e) => setSearch(e.target.value)} />

            <ul>
                {filtered.map((item) => (
                    <div key={item.id}>
                        <span onClick={() => dispatch(toggleTodo(item.id))} style={{ cursor: 'pointer', textDecoration: item.completed ? 'line-through' : 'none' }}>
                            <li >  {item.text.toUpperCase()}</li>
                        </span>
                        <button onClick={() => dispatch(deleteTodo(item.id))} style={{ marginBottom: '20px' }}>Delete</button>
                    </div>
                ))}
            </ul>
        </div>
    )
}

export default TodoForm