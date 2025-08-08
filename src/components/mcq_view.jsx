import React from "react";

const ChatMCQ = ({ response }) => {
    let mcqs = [];

    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    try {
        mcqs = JSON.parse(response);
    } catch (err) {
        return (<div className="chat chat-start">
            <div className="chat-bubble">{isValidUrl(response) ? <a href={response}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline">View the File</a> : response}
            </div>
        </div>)
    }

    const renderOption = (label, text, isCorrect) => (
        <div
            className={`alert shadow-lg ${isCorrect ? "alert-success" : "alert-info"
                }`}
        >
            <div>
                <span className="font-bold">{label}.</span> {text}{" "}
                {isCorrect && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="stroke-current flex-shrink-0 h-5 w-5 ml-2"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                )}
            </div>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto p-6 space-y-6 bg-base-100 rounded-lg shadow-lg">
            {mcqs.length === 0 && (
                <div className="alert alert-warning shadow-lg">
                    <div>No MCQs found or invalid JSON</div>
                </div>
            )}
            {mcqs.map((mcq, index) => {
                const answer = mcq.answer;
                return (
                    <div
                        key={index}
                        className="card bg-base-200 shadow-md border border-base-300"
                    >
                        <div className="card-body">
                            <h2 className="card-title mb-4">
                                Q{index + 1}: {mcq.question}
                            </h2>
                            <div className="space-y-3">
                                {renderOption("A", mcq.option_a, answer === "option_a")}
                                {renderOption("B", mcq.option_b, answer === "option_b")}
                                {renderOption("C", mcq.option_c, answer === "option_c")}
                                {renderOption("D", mcq.option_d, answer === "option_d")}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ChatMCQ;
