import './App.css'
import StudentForm from './component/StudentForm';
import StudentList from './component/StudentList';

function App() {

  return (
    <>
      <div>
        <h1>Student Tracker</h1>
        <StudentForm />
        <StudentList />
      </div>
    </>
  )
}

export default App
