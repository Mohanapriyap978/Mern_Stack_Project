
import React from 'react'
import {useParams} from 'react-router-dom'
const StudentDetails = () => {
    const {id} =useParams();
    const StudentDetails = [
        {SId :1,
        StudentName : "Mohana",
        Description:"Full Stack Developer"},
        {SId :2,StudentName : "Priya",Description:"Web Developer"},
        {SId :3,StudentName : "Ram",Description:"Embedded Guy"}
        ]
    const student = StudentDetails.filter((student)=>Number(id) === student.SId)
    console.log(student);
  return (
    <div>
        {student.map((s)=>(
            <>
              <h1>StudentDetail of {id}</h1>
              <p>Student Name:{s.StudentName}</p>
              <p>Description:{s.Description}</p>
            </>
       ))}
       
    </div>
  )
}

export default StudentDetails