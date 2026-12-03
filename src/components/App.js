import { useState } from 'react'
import TodoList from './TodoList'
function App(){
   const [todos,setToDo] = useState([
      {id: 0, content: "Learn React", buttonContent:"Complete", status: false},
      {id: 1, content: "Build a React app", buttonContent:"Complete", status: false},
      {id: 2, content: "Deploy the React app", buttonContent:"Complete", status: false},
   ]);
   function handleComplete(e){
      let id = Number(e.target.id);
      setToDo((prev)=>
         prev.map((item)=>(item.id===id ? {...item, status:true} : item))
      );
   }
   return (
    <>
       <h1>Parent Component</h1>
       <h2 style={{paddingLeft:"15px"}}>Child Component</h2>
       <ul>
        {
           todos.map(todo=>
              <TodoList todo={todo} handleComplete={handleComplete}/>
            )
        }
       </ul>
    </>
   )
}
export default App;