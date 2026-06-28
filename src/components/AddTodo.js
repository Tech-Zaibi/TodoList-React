import React, { useState } from 'react'
import './AddTodo.css'



function AddTodo(props) {

        const [title, setTitle] = useState("");
        const [desc, setDesc] = useState("");

        const handleSubmit = (e) => {
             e.preventDefault();
             if (!title || !desc) {
                 alert("Title or Description cannot be blank");
                 return;
             }
             if (props.addTodo) {
                 props.addTodo(title, desc);
             }
             setTitle("");
             setDesc("");
        };

    return (
        <div className="add-todo-container my-3">
            <h2>Add Todo</h2>
            <form className="add-todo-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Todo Title</label>
                    <input id="title" type="text" placeholder="Add title" value={title}
                        onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="desc">Todo Description</label>
                    <input id="desc" type="text" placeholder="Add description" value={desc}
                        onChange={(e) => setDesc(e.target.value)} />
                </div>

                <button type="submit" className="btn-submit">Add</button>
            </form>
        </div>
    )
}

export default AddTodo