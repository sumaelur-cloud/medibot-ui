"use client";

import { useState } from "react";

import { askQuestion } from "../services/api";
import SourceList from "./SourceList";

type Props = {
    role: string;
};

export default function ChatWindow(
    { role }: Props
) {

    const [question, setQuestion] =
        useState("");

    const [answer, setAnswer] =
        useState("");

    const [sources, setSources] =
        useState([]);

    const [retrievalType,
        setRetrievalType] =
        useState("");

    async function handleAsk() {

        const response =
            await askQuestion(
                question,
                role
            );

        setAnswer(
            response.answer
        );

        setSources(
            response.sources || []
        );

        setRetrievalType(
            response.retrieval_type || ""
        );
    }

    return (

        <div>

            <textarea
                className="
                    border
                    w-full
                    p-2
                    rounded
                "
                rows={4}
                value={question}
                onChange={(e) =>
                    setQuestion(
                        e.target.value
                    )
                }
                placeholder=
                    "Ask MediBot..."
            />

            <button
                className="
                    bg-blue-600
                    text-white
                    px-4
                    py-2
                    mt-2
                    rounded
                "
                onClick={handleAsk}
            >
                Ask
            </button>

            {answer && (

                <div
                    className="
                        mt-4
                        border
                        p-4
                        rounded
                    "
                >

                    <h2
                        className="
                            font-bold
                        "
                    >
                        Answer
                    </h2>

                    <p>{answer}</p>

                    <div
                        className="
                            mt-2
                            text-sm
                            text-gray-600
                        "
                    >
                        Retrieval:
                        {" "}
                        {retrievalType}
                    </div>

                </div>

            )}

            <SourceList
                sources={sources}
            />

        </div>
    );
}