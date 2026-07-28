import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [
  {
    id: 1,
    name: "Aarav Mehta",
    email: "aarav.mehta@gmail.com",
    phone: "9123456780",
    course: "React JS",
  },
  {
    id: 2,
    name: "Diya Kapoor",
    email: "diya.kapoor@gmail.com",
    phone: "9234567811",
    course: "Angular",
  },
  {
    id: 3,
    name: "Rohan Gupta",
    email: "rohan.gupta@gmail.com",
    phone: "9345678922",
    course: "Node.js",
  },
  {
    id: 4,
    name: "Sneha Iyer",
    email: "sneha.iyer@gmail.com",
    phone: "9456789033",
    course: "Java",
  },
  {
    id: 5,
    name: "Kabir Malhotra",
    email: "kabir.m@gmail.com",
    phone: "9567890144",
    course: "Python",
  },
  {
    id: 6,
    name: "Ananya Rao",
    email: "ananya.rao@gmail.com",
    phone: "9678901255",
    course: "Data Science",
  },
  {
    id: 7,
    name: "Vivaan Sharma",
    email: "vivaan.sharma@gmail.com",
    phone: "9789012366",
    course: "MERN Stack",
  },
  {
    id: 8,
    name: "Ishita Jain",
    email: "ishita.jain@gmail.com",
    phone: "9890123477",
    course: "UI/UX Design",
  },
  {
    id: 9,
    name: "Aditya Nair",
    email: "aditya.nair@gmail.com",
    phone: "9901234588",
    course: "TypeScript",
  },
  {
    id: 10,
    name: "Meera Joshi",
    email: "meera.joshi@gmail.com",
    phone: "9012345699",
    course: "Next.js",
  },
  {
    id: 11,
    name: "Arjun Patel",
    email: "arjun.patel@gmail.com",
    phone: "9123456701",
    course: "React Native",
  },
  {
    id: 12,
    name: "Kavya Reddy",
    email: "kavya.reddy@gmail.com",
    phone: "9234567812",
    course: "MongoDB",
  },
  {
    id: 13,
    name: "Yash Agarwal",
    email: "yash.agarwal@gmail.com",
    phone: "9345678923",
    course: "Express.js",
  },
  {
    id: 14,
    name: "Pooja Bansal",
    email: "pooja.bansal@gmail.com",
    phone: "9456789034",
    course: "C++",
  },
  {
    id: 15,
    name: "Karan Chawla",
    email: "karan.chawla@gmail.com",
    phone: "9567890145",
    course: "SQL",
  },
]
};

const studentSlice = createSlice({
  name: "students",

  initialState,

  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload,
      );
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id,
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },
  },
});

export const { addStudent, deleteStudent, updateStudent } = studentSlice.actions;

export default studentSlice.reducer;
