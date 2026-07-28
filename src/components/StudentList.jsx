import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Pencil, Trash2, Users, Mail, Phone, BookOpen } from "lucide-react";

import { deleteStudent } from "../features/studentSlice";

const StudentList = ({ setEditStudent }) => {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);

  const handleDelete = (id) => {
    dispatch(deleteStudent(id));
  };

  const handleEdit = (student) => {
    setEditStudent(student);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-300 mt-1">
            Manage all registered students
          </p>
        </div>

        {/* Student Count */}
        <div className="flex items-center gap-2 bg-indigo-50 text-zinc-700 px-4 py-2 rounded-xl">
          <Users className="w-5 h-5" />

          <span className="font-semibold">{students.length} Students</span>
        </div>
      </div>

      {/* Empty State */}
      {students.length === 0 ? (
        <div className="bg-zinc-800 border border-gray-200 rounded-2xl p-10 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-full bg-indigo-50 flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-gray-500" />
          </div>

          <h3 className="text-lg font-semibold text-gray-200">
            No students found
          </h3>

          <p className="text-gray-500 text-sm mt-1">
            Add your first student using the form.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-zinc-800 rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="max-h-125 overflow-x-auto overflow-y-auto">
              <table className="w-full">
                <thead className="bg-zinc-800 border-b border-gray-200">
                  <tr className="text-gray-200">
                    <th className="text-left px-6 py-4 text-xs font-bold  uppercase">
                      Student
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-bold  uppercase">
                      Email
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-bold  uppercase">
                      Phone
                    </th>

                    <th className="text-left px-6 py-4 text-xs font-bold  uppercase">
                      Course
                    </th>

                    <th className="text-center px-6 py-4 text-xs font-bold  uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {students.map((student) => (
                    <tr
                      key={student.id}
                      className="hover:bg-zinc-600/40 transition"
                    >
                      {/* Student */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                            {student.name?.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold text-gray-200">
                              {student.name}
                            </p>

                            <p className="text-xs text-gray-300">
                              ID: {student.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 ">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-200">{student.email}</span>
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-200">{student.phone}</span>
                        </div>
                      </td>

                      {/* Course */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-2 text-gray-200 px-3 py-1.5 rounded-lg text-sm font-medium">
                          <BookOpen className="w-4 h-4" />
                          {student.course}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          {/* Edit */}
                          <button
                            onClick={() => handleEdit(student)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-zinc-700 rounded-lg text-blue-300 border border-blue-400 transition"
                            title="Edit Student"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(student.id)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-zinc-700 rounded-lg text-red-300 border border-red-400 transition"
                            title="Delete Student"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {students.map((student) => (
              <div
                key={student.id}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >
                {/* Student Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                      {student.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {student.name}
                      </h3>

                      <p className="text-xs text-gray-400">ID: {student.id}</p>
                    </div>
                  </div>

                  <span className="bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-lg text-xs font-semibold">
                    {student.course}
                  </span>
                </div>

                {/* Student Details */}
                <div className="space-y-3 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="break-all">{student.email}</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{student.phone}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => handleEdit(student)}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold py-2.5 rounded-xl transition"
                  >
                    <Pencil className="w-4 h-4" />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(student.id)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2.5 rounded-xl transition"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default StudentList;
