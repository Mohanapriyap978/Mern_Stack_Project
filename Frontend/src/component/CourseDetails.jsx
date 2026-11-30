
import React from 'react'
import {useParams} from 'react-router-dom'
const CourseDetails = () => {
    const {id} =useParams();
    const CourseDetails = [
        {CId :1,
        CourseName : "Java Script",
        Description:"Programming Language"},
        {CId :2,CourseName : "MERN",Description:"Full Stack"},
        {CId :3,CourseName : "Java",Description:"Programming Language"}
        ]
    const course = CourseDetails.filter((course)=>Number(id) === course.CId)
    console.log(course);
  return (
    <div>
        {course.map((c)=>(
            <>
              <h1>CourseDetail of {id}</h1>
              <p>Course Name:{c.CourseName}</p>
              <p>Description:{c.Description}</p>
            </>
       ))};
       
    </div>
  )
}

export default CourseDetails