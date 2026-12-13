import React, { useState } from "react";

function HabitForm({ onAdd }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            alert("Please enter a habit title.");
            return;
        }

        onAdd(title.trim(), description.trim());

        setTitle("");
        setDescription("");
    };

    return (
        <form className="habit-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label>Habit Title</label>

                <input
                    type="text"
                    placeholder="e.g. Read a book"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label>Description</label>

                <textarea
                    rows="4"
                    placeholder="Write a short description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <button className="add-button" type="submit">
                Add Habit
            </button>

        </form>
    );
}

export default HabitForm;