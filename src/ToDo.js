import { useState } from "react";
const ToDo = ({tasks,title}) => {
    const handleDone=(e)=>{
        if(e.target.style.textDecoration){
            e.target.style.removeProperty("text-decoration");
        }else{
    e.target.style.setProperty("text-decoration", "line-through");
    }}
    return ( 
        <div className="todolist" >
            <h2>{title}</h2>
           {tasks.map((t)=>(
                <div className="list" key={t.id}>
                    <p onClick={handleDone}>{t.content}</p>
                </div>
            ))}
            <button>Add</button>
        </div>
     );
}
 
export default ToDo;