function ToDoList({todo,handleComplete}){
   return(
    <>
        <li>
          {todo.content}
          {!todo.status && <button id={todo.id} onClick={handleComplete}>{todo.buttonContent}</button> }
        </li>
    </>
   )
}
export default ToDoList;