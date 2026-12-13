import React from "react";

function Dashboard({ user, habits, setPage }) {

    const total = habits.length;

    const completed = habits.filter(
        (habit) => habit.completed
    ).length;

    const pending = total - completed;

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    return (
        <div className="dashboard">

            <div className="dashboard-heading">

                <div>
                    <p className="small-heading">
                        YOUR DAILY ROUTINE
                    </p>

                    <h1>Welcome back, {user}! ✨</h1>

                    <p>
                        Stay consistent with your habits.
                        Every small step matters.
                    </p>
                </div>

                <button
                    className="add-button"
                    onClick={() => setPage("habits")}
                >
                    + Add New Habit
                </button>

            </div>

            <div className="stats-grid">

                <div className="stat-card purple-card">
                    <div className="stat-icon">☑</div>
                    <p>Total Habits</p>
                    <h2>{total}</h2>
                    <small>Your daily goals</small>
                </div>

                <div className="stat-card yellow-card">
                    <div className="stat-icon">✓</div>
                    <p>Completed</p>
                    <h2>{completed}</h2>
                    <small>Great work today!</small>
                </div>

                <div className="stat-card pink-card">
                    <div className="stat-icon">◷</div>
                    <p>Remaining</p>
                    <h2>{pending}</h2>
                    <small>Keep going!</small>
                </div>

            </div>

            <div className="dashboard-panel">

                <div className="panel-heading">

                    <div>
                        <p className="small-heading">
                            STAY ON TRACK
                        </p>

                        <h3>Today's Progress</h3>
                    </div>

                    <strong>{progress}%</strong>

                </div>

                <div className="progress-bar">

                    <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                    ></div>

                </div>

                <div className="progress-info">
                    <span>Keep up the good work!</span>
                    <span>{completed} of {total} completed</span>
                </div>

            </div>

            <div className="dashboard-panel recent-panel">

                <div className="panel-heading">

                    <div>
                        <p className="small-heading">
                            YOUR DAILY ROUTINE
                        </p>

                        <h3>Your Habits</h3>
                    </div>

                    <button
                        className="text-button"
                        onClick={() => setPage("habits")}
                    >
                        View all habits →
                    </button>

                </div>

                {habits.length === 0 ? (

                    <p className="empty-message">
                        No habits added yet.
                    </p>

                ) : (

                    habits.slice(0, 3).map((habit) => (

                        <div className="recent-habit" key={habit.id}>

                            <span className={
                                habit.completed
                                    ? "mini-check completed"
                                    : "mini-check"
                            }>
                                {habit.completed ? "✓" : "○"}
                            </span>

                            <span>{habit.title}</span>

                            <span className={
                                habit.completed
                                    ? "completed-label"
                                    : "pending-label"
                            }>
                                {habit.completed ? "Completed" : "Pending"}
                            </span>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default Dashboard;