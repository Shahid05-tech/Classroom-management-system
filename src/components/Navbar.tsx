import { useClassroomStore } from "../store/useClassroomStore";

const Navbar = () => {
  const total = useClassroomStore(state => state.getTotalStudents());

  return (
    <div style={{ padding: 10, background: "#222", color: "white" }}>
      Total Students: {total}
    </div>
  );
};

export default Navbar;