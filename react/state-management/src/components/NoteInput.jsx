    import React, { useState } from "react";

    const NoteInput = () => {
    const [form, setForm] = useState({ title: "", description: "" });
    const [notes, setNotes] = useState([]);
    const [editIndex, setEditIndex] = useState(null); // ✅ tracks which note is being edited

    let handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // ✅ Delete function
    const handleDelete = (index) => {
        setNotes(notes.filter((_, i) => i !== index));
    };

    // ✅ Edit function — loads note into form
    const handleEdit = (index) => {
        setForm(notes[index]);
        setEditIndex(index);
    };

    // ✅ Submit handles both add and update
    const handleSubmit = (e) => {
        e.preventDefault();

        if (editIndex !== null) {
        // Update existing note
        setNotes(notes.map((note, i) => (i === editIndex ? form : note)));
        setEditIndex(null);
        } else {
        // Add new note
        setNotes((prevNotes) => [...prevNotes, form]);
        }

        setForm({ title: "", description: "" });
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">

        {/* Form Card */}
        <div className="bg-white w-full max-w-lg rounded-xl shadow-md p-6 mb-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {editIndex !== null ? "✏️ Edit Note" : "📝 Add a Note"}
            </h1>

            <form onSubmit={handleSubmit}>
            {/* Title Input */}
            <input
                type="text"
                name="title"
                value={form.title}
                placeholder="Enter the title of the note."
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            {/* Description Textarea */}
            <textarea
                name="description"
                placeholder="Enter the description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />

            <div className="flex gap-3">
                {/* Submit / Update Button */}
                <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                {editIndex !== null ? "Update Note" : "Add Note"}
                </button>

                {/* Cancel Button — only shows when editing */}
                {editIndex !== null && (
                <button
                    type="button"
                    onClick={() => {
                    setEditIndex(null);
                    setForm({ title: "", description: "" });
                    }}
                    className="w-full bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 rounded-lg transition duration-200"
                >
                    Cancel
                </button>
                )}
            </div>
            </form>
        </div>

        {/* Notes List */}
        <div className="w-full max-w-lg flex flex-col gap-4">
            {notes.map((note, index) => (
            <div
                key={index}
                className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-400"
            >
                <h3 className="text-lg font-bold text-gray-800 mb-1">{note.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{note.description}</p>

                <div className="flex gap-3">
                {/* Edit Button */}
                <button
                    onClick={() => handleEdit(index)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-lg text-sm font-medium transition duration-200"
                >
                    ✏️ Edit
                </button>

                {/* Delete Button */}
                <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-400 hover:bg-red-500 text-white px-4 py-1 rounded-lg text-sm font-medium transition duration-200"
                >
                    🗑️ Delete
                </button>
                </div>
            </div>
            ))}
        </div>

        </div>
    );
    };

    export default NoteInput;