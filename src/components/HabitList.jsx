import React from "react";
import HabitItem from "./HabitItem";

function HabitList({ habits, onToggle, onDelete, onEdit }) {

    if (habits.length === 0) {
        return (
            <div className="empty-message">
                No habits found. Add your first habit!
            </div>
        );
    }

    return (
        <div className="habit-list">

            {habits.map((habit) => (
                <HabitItem
                    key={habit.id}
                    habit={habit}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}

        </div>
    );
}

export default HabitList;