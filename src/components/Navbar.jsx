import React from "react";

function Navbar({ user, page, setPage, onLogout }) {

    return (
        <nav className="navbar">

            <div className="nav-logo">
                <span>✓</span> Habit Tracker
            </div>

            <div className="nav-links">

                <button
                    className={page === "dashboard" ? "nav-active" : ""}
                    onClick={() => setPage("dashboard")}
                >
                    Dashboard
                </button>

                <button
                    className={page === "habits" ? "nav-active" : ""}
                    onClick={() => setPage("habits")}
                >
                    My Habits
                </button>

            </div>

            <div className="nav-user">

                <span>👤 {user}</span>

                <button onClick={onLogout}>
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;