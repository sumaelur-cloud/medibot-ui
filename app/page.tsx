"use client";

import { useState } from "react";

import LoginForm from "../src/components/LoginForm";
import ChatWindow from "../src/components/ChatWindow";
import RoleBadge from "../src/components/RoleBadge";

export default function Home() {
    const [role, setRole] = useState("");

    if (!role) {
        return (
            <main className="p-8 max-w-4xl mx-auto">
                <LoginForm onLogin={setRole} />
            </main>
        );
    }

    return (
        <main className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">
                MediBot
            </h1>

            <RoleBadge role={role} />

            <ChatWindow role={role} />
        </main>
    );
}