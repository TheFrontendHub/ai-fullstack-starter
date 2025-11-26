"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [chatResponse, setChatResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const USER_ID = "user_123";

  useEffect(() => {
    fetch(`/api/analytics?user_id=${USER_ID}`)
      .then((r) => r.json())
      .then((data) => setAnalytics(data));

    fetch(`/api/recommendations?user_id=${USER_ID}`)
      .then((r) => r.json())
      .then((data) => setRecommendations(data.recommendations || []));
  }, []);

  async function handleSend() {
    if (!message.trim()) return;

    setLoading(true);
    setChatResponse(null);

    const resp = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, user_id: USER_ID }),
    });

    const data = await resp.json();
    setChatResponse(data);
    setMessage("");
    setLoading(false);
  }

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12">

      {/* ==== HEADER ==== */}
      <h1 className="text-3xl font-bold text-gray-900">📚 Your Learning Dashboard</h1>
      <p className="text-gray-600">Personalized analytics, recommendations, and AI assistant.</p>

      {/* ==== ANALYTICS CARDS ==== */}
      <section>
        <h2 className="text-xl font-semibold mb-4">📊 Analytics</h2>

        {!analytics ? (
          <div className="grid grid-cols-3 gap-4">
            {[1,2,3].map((i) => (
              <div key={i} className="p-6 bg-gray-200 animate-pulse rounded-xl h-24"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div className="p-6 bg-white shadow rounded-xl">
              <p className="text-sm text-gray-500">Total Messages</p>
              <p className="text-2xl font-bold">{analytics.totalMessages}</p>
            </div>

            <div className="p-6 bg-white shadow rounded-xl">
              <p className="text-sm text-gray-500">Most Common Intent</p>
              <p className="text-xl font-semibold">{analytics.commonIntent}</p>
            </div>

            <div className="p-6 bg-white shadow rounded-xl">
              <p className="text-sm text-gray-500">Last Active</p>
              <p className="text-lg">{new Date(analytics.lastActivity).toLocaleString()}</p>
            </div>

          </div>
        )}
      </section>

      {/* ==== RECOMMENDATIONS TIMELINE ==== */}
      <section>
        <h2 className="text-xl font-semibold mb-4">🎯 Recommendations for You</h2>

        {recommendations.length === 0 ? (
          <p className="text-gray-500">No recommendations yet.</p>
        ) : (
          <ul className="relative border-l border-gray-300 ml-4 space-y-6">
            {recommendations.map((rec, i) => (
              <li key={i} className="ml-4">
                <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[6px] top-1.5"></div>
                <p className="text-gray-800">{rec}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ==== CHAT UI ==== */}
      <section>
        <h2 className="text-xl font-semibold mb-4">💬 Ask a Question</h2>

        {/* Input */}
        <div className="flex gap-2">
          <input
            className="border p-3 flex-1 rounded-xl shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ask something..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            className="px-5 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
          >
            Send
          </motion.button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-gray-500 mt-2 animate-pulse">Thinking…</p>
        )}

        {/* Response bubble */}
        {chatResponse && (
          <div className="mt-6 space-y-4">

            <div className="bg-gray-100 p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">AI Intent</p>
              <p className="font-semibold">{chatResponse.intent}</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500 mb-1">Outline</p>
              <p>{chatResponse.outline}</p>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl shadow border">
              <p className="text-sm text-blue-700 font-semibold mb-1">Answer</p>
              <pre className="whitespace-pre-wrap text-blue-900">{chatResponse.answer}</pre>
            </div>

          </div>
        )}
      </section>

    </div>
  );
}