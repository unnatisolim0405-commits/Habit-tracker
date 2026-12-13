
import React, { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";

import Navbar from "./components/Navbar";
import sampleHabits from "./data/sampleHabits";

import "./App.css";

function App() {

    const [page, setPage] = useState("login");
    const [user, setUser] = useState("");
    const [habits, setHabits] = useState(sampleHabits);

    const handleLogin = (email, password) => {

        if (!email || !password.trim()) {
            alert("Please enter email and password.");
            return;
        }

        const username = email.split("@")[0];

        setUser(username);
        setPage("dashboard");
    };

    const handleRegister = (name, email, password) => {

        if (!name.trim() || !email || !password.trim()) {
            alert("Please fill all the fields.");
            return;
        }

        setUser(name.trim());
        setPage("dashboard");
    };

    const handleLogout = () => {
        setUser("");
        setPage("login");
    };

    const addHabit = (title, description) => {

        const newHabit = {
            id: Date.now(),
            title: title,
            description: description,
            completed: false
        };

        setHabits([...habits, newHabit]);
    };

    const toggleHabit = (id) => {

        setHabits(
            habits.map((habit) =>
                habit.id === id
                    ? { ...habit, completed: !habit.completed }
                    : habit
            )
        );
    };

    const deleteHabit = (id) => {

        setHabits(
            habits.filter((habit) => habit.id !== id)
        );
    };

    const editHabit = (id, title, description) => {

        setHabits(
            habits.map((habit) =>
                habit.id === id
                    ? { ...habit, title, description }
                    : habit
            )
        );
    };

    if (page === "login") {
        return (
            <Login
                onLogin={handleLogin}
                onRegister={() => setPage("register")}
            />
        );
    }

    if (page === "register") {
        return (
            <Register
                onRegister={handleRegister}
                onLogin={() => setPage("login")}
            />
        );
    }

    return (
        <div className="app">

            <Navbar
                user={user}
                page={page}
                setPage={setPage}
                onLogout={handleLogout}
            />

            <main className="main-content">

                {page === "dashboard" && (
                    <Dashboard
                        user={user}
                        habits={habits}
                        setPage={setPage}
                    />
                )}

                {page === "habits" && (
                    <Habits
                        habits={habits}
                        onAdd={addHabit}
                        onToggle={toggleHabit}
                        onDelete={deleteHabit}
                        onEdit={editHabit}
                    />
                )}

            </main>

        </div>
    );
}

export default App;
