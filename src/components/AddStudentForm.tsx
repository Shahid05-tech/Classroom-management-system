import { useState } from "react";
import { useClassroomStore } from "../store/useClassroomStore";

const AddStudentForm = () => {
  const [name, setName] = useState<string>("");
  const addStudent = useClassroomStore(state => state.addStudent);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addStudent(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Student name"
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddStudentForm;