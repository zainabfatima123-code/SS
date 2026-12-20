Step 1: Create a new file 
File: src/StudentInfo.jsx 
function StudentInfo() { 
  return ( 
    <div> 
      <h2>Student Information</h2> 
      <p>Course : B.Tech</p> 
      <p>Semester : V</p> 
      <p>Section : A</p> 
    </div> 
  ); 
} 
 
export default StudentInfo; 
 
Step 2: Modify App.jsx 
Replace the existing contents of App.jsx with: 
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
 
      <StudentInfo /> 
    </div> 
  ); 
}

npm create vite@latest student-app -- --template react

2. Navigate to project folder:
   cd student-app

3. Install dependencies:
   npm install

4. Open project in VS Code:
   code .
