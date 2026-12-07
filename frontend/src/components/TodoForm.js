import React, { useState } from "react";

const TodoForm = ({ onAdd }) => {
    const [title, setTitle] = useState("");

    const handleSubmit = async (e) =>{
        e.preventDefault();
        const success = await onAdd(title);
        if (success) setTitle("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
        <input 
            type="text"
            placeholder="Add a new todo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
        </form>
    );
};

export default TodoForm;