import React from 'react'
import {useNavigate} from 'react-router-dom'
import { Outlet } from 'react-router-dom';
const Student = () => {
    const navigate =useNavigate();
    const St = [
        {SId :1,StudentName : "Mohana"},
        {SId :2,StudentName : "Priya"},
        {SId :3,StudentName : "Ram"}
    ]
    const handleClick=(id) => {
        navigate(`/dashboard/student/${id}`);
    }
  return(
    <div> 
       {St.map((student)=>(
        <button 
        key={student.SId}
        onClick={()=>handleClick(student.SId)}>
            {student.StudentName}
        </button>
       ))}
       <Outlet />
    </div>
  )
}

export default Student