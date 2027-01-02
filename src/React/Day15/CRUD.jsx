import { useEffect, useState } from "react";
import Task15Nav from "./Task15Nav";

const CRUD = () => {
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = JSON.parse(localStorage.getItem("students") || "[]");
      return Array.isArray(savedStudents) ? savedStudents : [];
    } catch {
      return [];
    }
  });
  const [studentName, setStudentName] = useState("");
  const [studentAge, setStudentAge] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentCourse, setStudentCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const clearForm = () => {
    setStudentName("");
    setStudentAge("");
    setStudentEmail("");
    setStudentCourse("");
    setEditId(null);
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !studentAge || !studentEmail.trim() || !studentCourse.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    const student = {
      name: studentName.trim(),
      age: studentAge,
      email: studentEmail.trim(),
      course: studentCourse.trim(),
    };

    if (editId === null) {
      setStudents((current) => [...current, { id: Date.now(), ...student }]);
    } else {
      setStudents((current) => current.map((item) => item.id === editId ? { ...item, ...student } : item));
    }
    clearForm();
  };

  const handleEdit = (student) => {
    setStudentName(student.name);
    setStudentAge(String(student.age));
    setStudentEmail(student.email);
    setStudentCourse(student.course);
    setEditId(student.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    setStudents((current) => current.filter((student) => student.id !== id));
    if (editId === id) clearForm();
  };

  const inputClass =
    "rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-500/15";

  return (
    <main className="min-h-screen bg-[#f3f6f4] bg-[radial-gradient(ellipse_at_top,#d7ece4_0%,transparent_58%)] px-4 py-8 text-slate-800 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 flex justify-center">
          <Task15Nav />
        </div>
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Day 15 · Task 2
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Student records
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Add, update, and manage student details.
          </p>
        </header>

        <section className="mb-7 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-[0_12px_32px_-16px_rgba(6,78,59,0.16)] sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-900">
              {editId === null ? "Add a student" : "Edit student"}
            </h2>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              {students.length} {students.length === 1 ? "student" : "students"}
            </span>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Name
              <input
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Student name"
                className={inputClass}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Age
              <input
                required
                min="1"
                type="number"
                value={studentAge}
                onChange={(e) => setStudentAge(e.target.value)}
                placeholder="Age"
                className={inputClass}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Email
              <input
                required
                type="email"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                placeholder="student@example.com"
                className={inputClass}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Course
              <input
                required
                value={studentCourse}
                onChange={(e) => setStudentCourse(e.target.value)}
                placeholder="Course or major"
                className={inputClass}
              />
            </label>
            {message && (
              <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 sm:col-span-2">
                {message}
              </p>
            )}
            <div className="flex flex-wrap gap-2.5 sm:col-span-2">
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/25"
              >
                {editId === null ? "Add student" : "Save changes"}
              </button>
              {editId !== null && (
                <button
                  type="button"
                  onClick={clearForm}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-[0_12px_32px_-16px_rgba(6,78,59,0.16)]">
          <div className="border-b border-slate-100 bg-emerald-900 px-5 py-4 sm:px-6">
            <h2 className="font-semibold text-white">Student list</h2>
          </div>
          {students.length === 0 ? (
            <p className="px-5 py-12 text-center text-sm text-slate-500">
              No students yet. Add one using the form above.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-emerald-50/70 text-xs uppercase tracking-wide text-emerald-900/75">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Name</th>
                    <th className="px-5 py-3.5 font-semibold">Age</th>
                    <th className="px-5 py-3.5 font-semibold">Email</th>
                    <th className="px-5 py-3.5 font-semibold">Course</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {students.map((student) => (
                    <tr key={student.id} className="transition hover:bg-emerald-50/40">
                      <td className="px-5 py-3.5 font-medium text-slate-900">{student.name}</td>
                      <td className="px-5 py-3.5 tabular-nums text-slate-600">{student.age}</td>
                      <td className="px-5 py-3.5 text-slate-600">{student.email}</td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
                          {student.course}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEdit(student)}
                            className="cursor-pointer rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(student.id)}
                            className="cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default CRUD;
