Step 1: Modify StudentInfo.jsx 
Replace the existing code with: 
import { useState } from "react"; 
 
function StudentInfo(props) { 
  const [attendance] = useState("Present"); 
 
  return ( 
    <div> 
      <h2>Student Information</h2> 
      <p>Course : {props.course}</p> 
      <p>Semester : {props.semester}</p> 
      <p>Section : {props.section}</p> 
      <p>Attendance : {attendance}</p> 
    </div> 
  ); 
} 
 
export default StudentInfo; 
 
Step 2: Modify App.jsx 
Replace only the <StudentInfo /> line with: 
<StudentInfo 
  course="B.Tech" 
  semester="V" 
  section="A" 
/> 
The complete App.jsx becomes: 
import StudentInfo from "./StudentInfo"; 
 
function Student() { 
  return ( 
    <div> 
      <h2>Student Details</h2> 
      <p>ID : 101</p> 
      <p>Name : Rahul</p> 
      <p>Department : CSE</p> 
    </div> 
  ); 
} 
 
function App() { 
  return ( 
    <div> 
      <h1>Student Management System</h1> 
 
      <Student /> 
 
      <StudentInfo 
        course="B.Tech" 
        semester="V" 
        section="A" 
      /> 
    </div> 
  ); 
} 
 
export default App;