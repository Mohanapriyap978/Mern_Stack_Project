import React from 'react'
import Child from './Child'
const Parent =()=>{
    return(
        <div>
            <Child name="Mohanapriya"
                   email="mohanapriya@gmail.com"
                   mobile="123456789"
                   mark={[90, 95, 100]}
                   dept={{
                     PL : "JavaScript",
                     stack:"MERN"
                   }}
                   isactive={true} />
            <Child name="Priya"
                   email="priya@gmail.com"
                   mobile="987654321"
                   mark={[85, 90, 95]} 
                   dept={{
                        PL:"Python",
                        stack:"Django"
                   }}
                   isactive={false}/>
        </div>
    )
}
export default Parent;