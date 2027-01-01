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

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-8 text-slate-800 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 flex justify-center"><Task15Nav /></div>
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Day 15 · Task 2</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-slate-900">Student records</h1>
          <p className="mt-2 text-sm text-slate-600">Add, update, and manage student details.</p>
        </header>

        <section className="mb-7 rounded-lg border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-900">{editId === null ? "Add a student" : "Edit student"}</h2>
            <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-slate-600">
              {students.length} {students.length === 1 ? "student" : "students"}
            </span>
          </div>
          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Name
              <input required value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Student name" className="rounded-md border border-stone-300 px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Age
              <input required min="1" type="number" value={studentAge} onChange={(e) => setStudentAge(e.target.value)} placeholder="Age" className="rounded-md border border-stone-300 px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Email
              <input required type="email" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} placeholder="student@example.com" className="rounded-md border border-stone-300 px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Course
              <input required value={studentCourse} onChange={(e) => setStudentCourse(e.target.value)} placeholder="Course or major" className="rounded-md border border-stone-300 px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200" />
            </label>
            {message && <p role="alert" className="text-sm text-rose-700 sm:col-span-2">{message}</p>}
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <button type="submit" className="rounded-md bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2">
                {editId === null ? "Add student" : "Save changes"}
              </button>
              {editId !== null && <button type="button" onClick={clearForm} className="rounded-md border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-stone-50">Cancel</button>}
            </div>
          </form>
        </section>

        <section className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-4 sm:px-6">
            <h2 className="font-semibold text-slate-900">Student list</h2>
          </div>
          {students.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-slate-500">No students yet. Add one using the form above.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-stone-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr><th className="px-5 py-3 font-semibold">Name</th><th className="px-5 py-3 font-semibold">Age</th><th className="px-5 py-3 font-semibold">Email</th><th className="px-5 py-3 font-semibold">Course</th><th className="px-5 py-3 text-right font-semibold">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-stone-50/70">
                      <td className="px-5 py-3 font-medium text-slate-800">{student.name}</td>
                      <td className="px-5 py-3 text-slate-600">{student.age}</td>
                      <td className="px-5 py-3 text-slate-600">{student.email}</td>
                      <td className="px-5 py-3 text-slate-600">{student.course}</td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(student)} className="rounded border border-stone-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-stone-100">Edit</button>
                          <button onClick={() => handleDelete(student.id)} className="rounded border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50">Delete</button>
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
