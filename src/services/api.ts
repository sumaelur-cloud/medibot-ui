const API_BASE = "http://127.0.0.1:8000";

export async function login(
    username: string,
    password: string
) {

    const response = await fetch(
        `${API_BASE}/login`,
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        }
    );

    return response.json();
}


export async function askQuestion(
    question: string,
    role: string
) {

    const response = await fetch(
        `${API_BASE}/chat`,
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify({
                question,
                role
            })
        }
    );

    return response.json();
}