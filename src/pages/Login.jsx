import React from "react";
import AuthForm from "../components/AuthForm";

function Login({ onLogin, onRegister }) {

    return (
        <AuthForm
            type="login"
            onSubmit={onLogin}
            onSwitch={onRegister}
        />
    );
}

export default Login;