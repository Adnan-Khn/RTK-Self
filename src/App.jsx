import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const App = () => {
  const [editStudent, setEditStudent] = useState(null);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-900 border-b border-white shadow-sm px-4 sm:px-6 py-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-gray-200">
          Student Management System
        </h1>

        <p className="text-center text-gray-400 mt-2 text-sm sm:text-base">
          Manage students easily
        </p>
      </header>

      {/* Main Content */}
      <div className="max-w-400 mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8">
          {/* LEFT SIDE - STUDENT FORM */}
          <aside className="bg-zinc-700 rounded-2xl shadow-lg p-6 sm:p-8 h-fit lg:sticky lg:top-6">
            <StudentForm
              editStudent={editStudent}
              setEditStudent={setEditStudent}
            />
          </aside>

          {/* RIGHT SIDE - STUDENTS LIST */}
          <main className="bg-zinc-700 rounded-2xl shadow-lg p-6 sm:p-8 min-w-0">
            <div className="mb-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Students List
              </h2>

              <p className="text-sm sm:text-base text-gray-500 mt-2">
                View, update and delete student records
              </p>
            </div>

            <StudentList setEditStudent={setEditStudent} />
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
