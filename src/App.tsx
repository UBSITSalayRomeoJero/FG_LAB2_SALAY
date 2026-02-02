import './App.css'

function App() {
  const studentName: string = "Romeo Jero M. Salay";
  const course: string = "BS Information Technology";
  const isEnrolled: boolean = true;
  const subjects: string[] = [
    "APTECH1", 
    "PROGIT2", 
    "DBMWEB1", 
    "PATHFT4", 
    "ARTAPP1", 
    "INTRCS1", 
    "OPSYST1",
    "SITNET2"
  ]

  return (
    <>
      <h1>{studentName}</h1>
      <h2>{course}</h2>
      <h2>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</h2>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  )
}

export default App
