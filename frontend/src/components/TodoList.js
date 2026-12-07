import React from "react";
import useTodos from "../hooks/useTodos"
import TodoForm from "./TodoForm"
import TodoItem from "./TodoItem"

const TodoList = () => {
    const { todos, loading, error, addTodo, editTodo, removeTodo } = useTodos();

    if (loading) return <h2>Loading...</h2>;

    return(
        <div className="container">
            <h1>To-Do List</h1>

            <TodoForm onAdd={addTodo}/>

            {error && <p className="error">{error}</p>}

            {todos.length === 0 && <p className="empty">No Todos yet.</p>}

            <div className="todos">
                {todos.map((todo)=>(
                    <TodoItem key={todo._id}
                    todo={todo}
                    onUpdate={editTodo}
                    onDelete={removeTodo}
                    />
                ))}
            </div>
        </div>
    )
    }

    export default TodoList;
