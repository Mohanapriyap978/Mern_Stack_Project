import React from 'react'
const Child =({name, email, mobile, mark,dept,isactive})=>{
    return(
        <div>
            <h1>Name:{name}</h1>
            <p> Email:{email}</p>
            <p>Mobile:{mobile}</p>
            <h2>Department</h2>
            <p>Programming Language:{dept.PL}</p>
            <p>Stack:{dept.stack}</p>
            {mark.map((m,i)=>
                <p key={i}>{`Mark ${i+1}: ${m}`}</p>
            )}
            <p>Active:{isactive ? "Online" : "Offline"}</p>
        </div>
    )
}
export default Child;

