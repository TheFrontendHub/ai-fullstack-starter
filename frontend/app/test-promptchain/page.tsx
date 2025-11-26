"use client";

import { useState } from "react";

export default function TestChatPromptChain() {
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState("test_user");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, user_id: userId }),
      });
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      console.error(err);
      setResponse({ error: "Request failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">Test Chat + Prompt Chaining</h1>

      <textarea
        className="w-full h-32 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-400"
        onClick={sendMessage}
        disabled={loading}
      >
        {loading ? "Thinking..." : "Send"}
      </button>

      {response && (
        <div className="space-y-3 mt-4">
          {response.error ? (
            <div className="p-3 bg-red-100 text-red-700 rounded-md">{response.error}</div>
          ) : (
            <>
              <div className="p-3 bg-gray-100 rounded-md">
                <strong>Intent:</strong> {response.intent}
              </div>
              <div className="p-3 bg-gray-50 rounded-md">
                <strong>Outline:</strong>
                <pre>{response.outline}</pre>
              </div>
              <div className="p-3 bg-gray-50 rounded-md">
                <strong>Answer:</strong>
                <p>{response.answer}</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-md">
                <strong>Memories Found:</strong> {response.memoriesFound}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}