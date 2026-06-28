import React from "react"

function Footer() {
 let footerStyle = {
    position: "relative",
    top: "92.5vh",
    width: "100%",
    border: "2px solid red"
 }

  return (
    <div>
      <p className="bg-dark text-light text-center p-3" style={footerStyle}>
        Copyright &copy; MyTodosList.com
      </p>
    </div>
  )
}

export default Footer