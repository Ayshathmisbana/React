import { useState} from "react";
function Voting(){
    const[name,setName]=useState('')
    const[age,setAge]=useState(0)
    const[msg,setMsg]=useState('')
    return(
        <div>
            <h1>Voting</h1>
            <input type ="text" placeholder="enter your name" onChange={(e)=>setName(e.target.value)}/>
            <p>your name is:{name}</p>

            <input type="text" placeholder="enter your age" onChange={(event)=>setAge(event.target.value)}/>
        < button onClick={()=>setMsg(age>18?"eligible for voting":"not eligible for voting")}>submit</button>
        <p>{age}</p>
        <p>eligibility: {msg}</p>
        </div>
    )
}
export default Voting