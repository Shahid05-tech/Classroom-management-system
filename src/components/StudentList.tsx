import { useClassroomStore } from "../store/useClassroomStore";

const StudentList = () => {
  const selected = useClassroomStore(state => state.selectedClassroomId);
  const students = useClassroomStore(state =>
    state.getStudentsByClassroom(selected)
  );
  const removeStudent = useClassroomStore(state => state.removeStudent);
  const moveStudent = useClassroomStore(state => state.moveStudent);

  return (
    <div>
      <h3>Students</h3>
      {students.map(s => (
        <div key={s.id}>
          {s.name} ({s.attendance})
          <button onClick={() => removeStudent(s.id)}>❌</button>
          <button onClick={() => moveStudent(s.id, selected === 1 ? 2 : 1)}>
            🔁 Move
          </button>
        </div>
      ))}
    </div>
  );
};

export default StudentList;