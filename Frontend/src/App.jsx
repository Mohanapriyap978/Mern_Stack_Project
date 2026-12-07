 // for signup
// import React from "react";
// import Signup from "./Auth/Signup";

// function App() {
//     return (
//         <div>
//             <Signup />
//         </div>
//     );
// }

// export default App;

//functional component
// function App(){
//   return(
//     <h1>APP</h1>
//   )
// }
// export default App;
  
// const App=()=>{
//   return(
//     <h1>Hello</h1>
//   )
// }
// export default App;

// import {Component} from  "react";                //class component
// class App extends Component{
//   render(){
//     return(
//       <h1>Hello</h1>
//     )
//   }
// }
// export default App;

import React from "react";
import Navbar from './component/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Contact from './pages/Contact';
import Parent from './component/Parent';
import Counter from './component/Counter';
import Login from './Auth/Login';
import Effect from './Hocks/Effect';
import FetchApi from "./Hocks/FetchApi";
import Reducer from './Hocks/Reducer';
import {Routes,Route} from 'react-router-dom'
import Dashboard from "./component/Dashboard";
import CourseDetails from "./component/CourseDetails";
import Course from './component/Course';
import Student from './component/Student';
import StudentDetails from './component/StudentDetails';
import User from "./component/User";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "./component/ErrorBoundary";
import Todo from './component/Todo';
import TodoApi from './component/TodoApi';
import FileUpload from './pages/FileUpload';
import AIChat from './pages/AIChat';
import SocketEg from "./pages/SocketEg";

 // const message="<script>alert('Hacked')</script>"
// const message="<img src=x onError={alert('Hacked')} />"  for div tag
const App=()=>{
  return(
      <>
        {/* <Login /> */}
        {/*{message}*/}
        {/* <Navbar />  */}
        <Routes>
          <Route path="/dashboard" element= {<Dashboard/>}>
            <Route path="home" element= {<Home name="Mohana"/>} />
            <Route path='about' element={<About />} />
            <Route path='contact' element={<Contact />} />
            <Route path='service' element={
              <ErrorBoundary>
                <Service />
              </ErrorBoundary>
            }> </Route>
            <Route path='state' element={<Counter />} />
            <Route path='effect' element={<Effect />} />
            <Route path='userdata' element={<FetchApi />} />
            <Route path='props' element={<Parent />} />
            <Route path='reducer' element={<Reducer />} />
            <Route path='todo' element={<Todo />} />;
            <Route path='todoapi' element={<TodoApi />} />;
            <Route path='fileupload' element={<FileUpload />} />;
            <Route path='aichat' element={<AIChat />} />;
            <Route path='user' element={<User />}/>
            <Route path='socket' element={<SocketEg />}/>;
            <Route path='course' element={<Course />}>
            <Route path=":id" element={<CourseDetails />}/>
            </Route>
            <Route path='student' element={<Student />}>
            <Route path=":id" element={<StudentDetails />}/>
            </Route>
          </Route>
            <Route path='/' element={<Login />} />
            <Route path='*' element={<NotFound />} />
        </Routes>
        {/* <Counter /> */}
       {/* <Effect />*/}
        {/* <FetchApi />
        <Reducer /> */}
    {/*  <Parent />*/}
        {/* <Home name = "Mohanapriya"/>
        <Contact /> */}
        {/* <About />
        <Service />
        
        <h1>App</h1> */}
      </>
    // <div dangerouslySetInnerHTML={{
    //   __html:message
    // }}>
    // </div>
   // <p className="text-3xl">Welcome</p>
  )
}
export default App;