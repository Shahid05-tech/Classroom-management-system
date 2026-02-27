import Navbar from "./components/Navbar";
import ClassroomList from "./components/ClassroomList";
import AddStudentForm from "./components/AddStudentForm";
import StudentList from "./components/StudentList";

function App() {
  return (
    <>
      <Navbar />
      <ClassroomList />
      <AddStudentForm />
      <StudentList />
    </>
  );
}

export default App;