"use client";

import { useState } from "react";

import { login } from "../services/api";

type Props = {
    onLogin:
        (
            role: string
        ) => void;
};

export default function LoginForm(
    { onLogin }: Props
) {

    const [username,
        setUsername] =
        useState("");

    const [password,
        setPassword] =
        useState("");

    async function handleLogin() {

        try {

            const response =
                await login(
                    username,
                    password
                );

            onLogin(
                response.role
            );

        } catch {

            alert(
                "Login failed"
            );
        }
    }

    return (

        <div
            className="
                border
                p-4
                rounded
            "
        >

            <h2
                className="
                    text-xl
                    font-bold
                    mb-4
                "
            >
                MediBot Login
            </h2>

            <input
                className="
                    border
                    p-2
                    w-full
                    mb-2
                "
                placeholder=
                    "Username"
                value={username}
                onChange={(e) =>
                    setUsername(
                        e.target.value
                    )
                }
            />

            <input
                className="
                    border
                    p-2
                    w-full
                    mb-2
                "
                type="password"
                placeholder=
                    "Password"
                value={password}
                onChange={(e) =>
                    setPassword(
                        e.target.value
                    )
                }
            />

            <button
                className="
                    bg-green-600
                    text-white
                    px-4
                    py-2
                    rounded
                "
                onClick={handleLogin}
            >
                Login
            </button>

        </div>
    );
}