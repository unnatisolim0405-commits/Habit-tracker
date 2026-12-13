import React, { useState } from "react";

import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";

function Habits({
    habits,
    onAdd,
    onToggle,
    onDelete,
    onEdit
}) {

    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState("all");

    const filteredHabits = habits.filter((habit) => {

        if (filter === "completed") {
            return habit.completed;
        }

        if (filter === "pending") {
            return !habit.completed;
        }

        return true;
    });

    const handleAdd = (title, description) => {
        onAdd(title, description);
        setShowForm(false);
    };

    return (
        <div className="habits-page">

            <div className="page-heading">

                <div>
                    <p className="small-heading">
                        YOUR DAILY ROUTINE
                    </p>

                    <h1>My Habits</h1>

                    <p>
                        Manage your daily habits. Mark them as
                        completed when you're done.
                    </p>
                </div>

                <button
                    className="add-button"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? "Close" : "+ Add Habit"}
                </button>

            </div>

            {showForm && (
                <div className="dashboard-panel form-panel">

                    <h3>Add New Habit</h3>

                    <HabitForm onAdd={handleAdd} />

                </div>
            )}

            <div className="filter-buttons">

                <button
                    className={filter === "all" ? "filter-active" : ""}
                    onClick={() => setFilter("all")}
                >
                    All Habits
                </button>

                <button
                    className={filter === "completed" ? "filter-active" : ""}
                    onClick={() => setFilter("completed")}
                >
                    Completed
                </button>

                <button
                    className={filter === "pending" ? "filter-active" : ""}
                    onClick={() => setFilter("pending")}
                >
                    Pending
                </button>

            </div>

            <div className="dashboard-panel">

                <HabitList
                    habits={filteredHabits}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />

            </div>

            <p className="footer-text">
                Build routines that last. One habit at a time.
            </p>

        </div>
    );
}

export default Habits;