import React, { useState } from "react";

function AuthForm({ type, onSubmit, onSwitch }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const isRegister = type === "register";

    const submitForm = (e) => {
        e.preventDefault();

        if (isRegister) {
            onSubmit(name, email, password);
        } else {
            onSubmit(email, password);
        }
    };

    return (

        <div className="auth-container">

            <div className="auth-card">

                <div className="auth-icon">✓</div>

                <p className="small-heading">
                    BUILD BETTER HABITS
                </p>

                <h2>
                    {isRegister ? "Create your account" : "Welcome back!"}
                </h2>

                <p className="auth-description">
                    {isRegister
                        ? "Start your journey towards a better routine."
                        : "Sign in to continue building good habits."}
                </p>

                <form onSubmit={submitForm}>

                    {isRegister && (

                        <div className="form-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                    )}

                    <div className="form-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button className="auth-button" type="submit">

                        {isRegister ? "Create Account" : "Login to dashboard"}

                    </button>

                </form>

                <p className="switch-text">

                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <span onClick={onSwitch}>
                        {isRegister ? " Login" : " Sign up"}
                    </span>

                </p>

            </div>

        </div>

    );
}

export default AuthForm;