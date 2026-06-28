import React from "react"
import TodoItem from "./TodoItem"


function Todos(props) {
  return (
    <div className="container">
      <br />
      <br />
      <h3 className="text-center my-3">Todos List</h3>
      {props.todos.length === 0 ? (
        "No Todos to display"
      ) : (
        props.todos.map((todo) => {

          return (
            <>
              <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete} /> <hr />
            </>
          )

        })
      )}
    </div>
  );
}

export default Todos