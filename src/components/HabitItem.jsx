import React, { useState } from "react";

function HabitItem({ habit, onToggle, onDelete, onEdit }) {

    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(habit.title);
    const [description, setDescription] = useState(habit.description);

    const saveEdit = () => {

        if (!title.trim()) {
            alert("Habit title cannot be empty.");
            return;
        }

        onEdit(habit.id, title.trim(), description.trim());
        setEditing(false);
    };

    return (
        <div className="habit-item">

            <button
                className={habit.completed ? "check-button checked" : "check-button"}
                onClick={() => onToggle(habit.id)}
            >
                {habit.completed ? "✓" : ""}
            </button>

            {editing ? (

                <div className="edit-area">

                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <input
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button onClick={saveEdit}>Save</button>

                    <button onClick={() => setEditing(false)}>
                        Cancel
                    </button>

                </div>

            ) : (

                <div className="habit-details">
                    <h4>{habit.title}</h4>
                    <p>{habit.description || "No description added."}</p>
                </div>

            )}

            <span className={habit.completed ? "completed-label" : "pending-label"}>
                {habit.completed ? "Completed" : "Pending"}
            </span>

            {!editing && (
                <div className="habit-actions">

                    <button
                        className="edit-action"
                        onClick={() => setEditing(true)}
                    >
                        ✎
                    </button>

                    <button
                        className="delete-action"
                        onClick={() => onDelete(habit.id)}
                    >
                        ✕
                    </button>

                </div>
            )}

        </div>
    );
}

export default HabitItem;