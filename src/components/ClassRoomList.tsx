import { useClassroomStore } from "../store/useClassroomStore";

const ClassroomList = () => {
  const classrooms = useClassroomStore(state => state.classrooms);
  const selected = useClassroomStore(state => state.selectedClassroomId);
  const setSelected = useClassroomStore(state => state.setSelectedClassroom);

  return (
    <div>
      <h2>Classrooms</h2>
      {classrooms.map(c => (
        <button
          key={c.id}
          onClick={() => setSelected(c.id)}
          style={{
            margin: 5,
            background: selected === c.id ? "green" : "lightgray"
          }}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
};

export default ClassroomList;