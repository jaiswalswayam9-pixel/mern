import axios from "axios";
import react, { useState,useEffect } from "react";
import Demo from "./Demo.jsx";
const Todo=({text})=>{
    const[todos,setTodos]=useState([]);
    useEffect(()=>{
        async function fetchTodos() {
            console.log("useefffect");
            const res=await axios.get("http://localhost:7777/");
            console.log(res.data);
        }
        fetchTodos();
    },[])


    return(
        <div>
            <Demo text={text} todos={todos} />
            
        </div>
    )
}

export default Todo;
