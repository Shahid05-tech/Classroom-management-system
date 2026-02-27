import { create } from "zustand";

export interface Student {
  id: number;
  name: string;
  classroomId: number;
  attendance: "present" | "absent";
}

export interface Classroom {
  id: number;
  name: string;
  capacity: number;
}

interface ClassroomStore {
  students: Student[];
  classrooms: Classroom[];
  selectedClassroomId: number;

  addStudent: (name: string) => void;
  removeStudent: (id: number) => void;
  moveStudent: (id: number, newClassroomId: number) => void;
  setSelectedClassroom: (id: number) => void;

  getTotalStudents: () => number;
  getStudentsByClassroom: (id: number) => Student[];
}

export const useClassroomStore = create<ClassroomStore>((set, get) => ({
  students: [],
  classrooms: [
    { id: 1, name: "Class A", capacity: 5 },
    { id: 2, name: "Class B", capacity: 5 },
  ],
  selectedClassroomId: 1,

  addStudent: (name) => {
    const { students, selectedClassroomId, classrooms } = get();
    const classroom = classrooms.find(c => c.id === selectedClassroomId)!;
    const count = students.filter(s => s.classroomId === selectedClassroomId).length;

    if (count >= classroom.capacity) {
      alert("Classroom full!");
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      name,
      classroomId: selectedClassroomId,
      attendance: "present",
    };

    set({ students: [...students, newStudent] });
  },

  removeStudent: (id) =>
    set(state => ({
      students: state.students.filter(s => s.id !== id),
    })),

  moveStudent: (id, newClassroomId) =>
    set(state => ({
      students: state.students.map(s =>
        s.id === id ? { ...s, classroomId: newClassroomId } : s
      ),
    })),

  setSelectedClassroom: (id) => set({ selectedClassroomId: id }),

  getTotalStudents: () => get().students.length,

  getStudentsByClassroom: (id) =>
    get().students.filter(s => s.classroomId === id),
}));