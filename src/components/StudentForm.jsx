import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { UserPlus, Save, X, Mail, Phone, BookOpen } from "lucide-react";

import { addStudent, updateStudent } from "../features/studentSlice";

const StudentForm = ({ editStudent, setEditStudent }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  // Edit button click hone ke baad
  // existing student ka data form mein fill hoga
  useEffect(() => {
    if (editStudent) {
      reset({
        name: editStudent.name,
        email: editStudent.email,
        phone: editStudent.phone,
        course: editStudent.course,
      });
    } else {
      reset({
        name: "",
        email: "",
        phone: "",
        course: "",
      });
    }
  }, [editStudent, reset]);

  const formSubmit = (data) => {
    if (editStudent) {
      const updatedData = {
        id: editStudent.id,
        ...data,
      };
      dispatch(updateStudent(updatedData));
      setEditStudent(null);
      reset();
    } else {
      const newStudent = {
        id: Date.now(),
        ...data,
      };

      dispatch(addStudent(newStudent));
      setEditStudent(null);
      reset();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Card */}
      <div className="bg-zinc-800 rounded-2xl shadow-lg border border-gray-300 overflow-hidden">
        {/* Header */}
        <div className="bg-grey-600 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
              {editStudent ? (
                <Save className="w-6 h-6 text-white" />
              ) : (
                <UserPlus className="w-6 h-6 text-white" />
              )}
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                {editStudent ? "Update Student" : "Add Student"}
              </h2>

              <p className="text-sm text-indigo-100 mt-1">
                {editStudent
                  ? "Update student information"
                  : "Add a new student to the system"}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(formSubmit)} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Student Name
            </label>

            <div className="relative">
              <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              <input
                {...register("name", {
                  required: "Name is required",
                })}
                type="text"
                placeholder="Enter student name"
                className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition bg-gray-600 text-gray-200 
                  ${
                    errors.name
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
                  }
                `}
              />
            </div>

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              <input
                {...register("email", {
                  required: "Email is required",
                })}
                type="email"
                placeholder="Enter email address"
                className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition bg-gray-600 text-gray-200 
                  ${
                    errors.email
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
                  }
                `}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Phone Number
            </label>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              <input
                {...register("phone", {
                  required: "Phone is required",
                  minLength: {
                    value: 10,
                    message: "Phone number must be 10 digits",
                  },
                  maxLength: {
                    value: 10,
                    message: "Phone number must be 10 digits",
                  },
                })}
                type="tel"
                maxLength={10}
                placeholder="Enter 10 digit phone number"
                className={`w-full bg-gray-600 text-gray-200 pl-11 pr-4 py-3 rounded-xl border outline-none transition ${
                  errors.phone
                    ? "border-red-500 focus:ring-2 focus:ring-red-100"
                    : "border-gray-200 focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
                }`}
              />
            </div>

            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Course */}
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2">
              Select Course
            </label>

            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />

              <select
                {...register("course", {
                  required: "Course is required",
                })}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-gray-600 text-gray-200  outline-none transition appearance-none
                  ${
                    errors.course
                      ? "border-red-500 focus:ring-2 focus:ring-red-100"
                      : "border-gray-200 focus:border-gray-500 focus:ring-2 focus:ring-gray-100"
                  }
                `}
              >
                <option value="">Select Course</option>
                <option value="React">React</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Node.js">Node.js</option>
                <option value="Full Stack">Full Stack</option>
              </select>
            </div>

            {errors.course && (
              <p className="text-red-500 text-sm mt-1">
                {errors.course.message}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-3">
            {/* Submit */}
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2
                bg-olive-600 hover:bg-olive-700
                text-white font-semibold
                py-3 px-5 rounded-xl
                transition duration-200
                shadow-md hover:shadow-lg
                active:scale-[0.98]"
            >
              {editStudent ? (
                <>
                  <Save className="w-5 h-5 cursor-pointer" />
                  Update Student
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 cursor-pointer" />
                  Add Student
                </>
              )}
            </button>

            {/* Cancel */}
            {editStudent && (
              <button
                type="button"
                onClick={() => {
                  setEditStudent(null);
                  reset();
                }}
                className="flex-1 flex items-center justify-center gap-2
                  bg-gray-100 hover:bg-gray-200 cursor-pointer
                  text-gray-700 font-semibold
                  py-3 px-5 rounded-xl
                  transition duration-200
                  active:scale-[0.98]"
              >
                <X className="w-5 h-5" />
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
