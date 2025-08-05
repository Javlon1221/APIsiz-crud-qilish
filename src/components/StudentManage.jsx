import { useState } from "react";
import maleImage from "../assets/male.png";
import femaleImage from "../assets/female.png";
import { Talaba } from "../static/main";

const StudentManage = () => {
  const [students, setStudents] = useState(Talaba);
  const [form, setForm] = useState({ fullname: "", profession: "", gender: "" });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.fullname || !form.profession || !form.gender) {
      alert("Please fill all fields");
      return;
    }

    if (editingId !== null) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editingId ? { ...s, ...form } : s
        )
      );
      setEditingId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...form,
      };
      setStudents((prev) => [...prev, newStudent]);
    }

    setForm({ fullname: "", profession: "", gender: "" });
  };

  const handleDelete = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const handleEdit = (student) => {
    setForm({
      fullname: student.fullname,
      profession: student.profession,
      gender: student.gender,
    });
    setEditingId(student.id);
  };

  return (
    <>
      <div className="mb-10 bg-slate-800 p-6 rounded-xl">
        <h2 className="text-xl mb-4 font-bold text-white">
          {editingId ? "Update Student" : "Create Student"}
        </h2>
        <form className="grid md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <input
            name="fullname"
            value={form.fullname}
            onChange={handleChange}
            className="border bg-slate-700 border-slate-500 rounded-lg py-2 px-4 text-white"
            type="text"
            placeholder="Full name"
          />
          <input
            name="profession"
            value={form.profession}
            onChange={handleChange}
            className="border bg-slate-700 border-slate-500 rounded-lg py-2 px-4 text-white"
            type="text"
            placeholder="Profession"
          />
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="border bg-slate-700 border-slate-500 rounded-lg py-2 px-4 text-white"
          >
            <option value="" hidden>
              Select gender
            </option>
            <option value="male" className="bg-slate-800">
              Male
            </option>
            <option value="female" className="bg-slate-800">
              Female
            </option>
          </select>
          <button
            type="submit"
            className="border cursor-pointer hover:opacity-70 border-slate-700 rounded-lg py-2 px-4 bg-slate-900 text-white"
          >
            {editingId ? "Update" : "Submit"}
          </button>
        </form>
      </div>

      <div className="grid lg:grid-cols-5 md:grid-cols-3 gap-6">
        {students.map((student) => (
          <div
            key={student.id}
            className="p-4 bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <div className="relative">
              <img
                className="w-40 h-40 object-cover mx-auto rounded-full"
                src={student.gender === "female" ? femaleImage : maleImage}
                alt={student.fullname}
              />
            </div>
            <div className="text-center mt-4 text-white">
              <h3 className="font-bold text-xl">{student.fullname}</h3>
              <p className="my-2 text-gray-400">{student.profession}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleDelete(student.id)}
                  className="py-1 border border-red-500 rounded-lg text-sm flex-1 text-red-500 hover:bg-red-500 hover:text-white transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleEdit(student)}
                  className="py-1 border border-green-500 rounded-lg text-sm flex-1 text-green-500 hover:bg-green-500 hover:text-white transition"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default StudentManage;
