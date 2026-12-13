import React from "react";
import AuthForm from "../components/AuthForm";

function Register({ onRegister, onLogin }) {

    return (
        <AuthForm
            type="register"
            onSubmit={onRegister}
            onSwitch={onLogin}
        />
    );
}

export default Register;