"use client";

import { useState } from "react";

export default function TestRAG() {
  const [uploadText, setUploadText] = useState("");
  const [query, setQuery] = useState("");
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [ragResult, setRagResult] = useState<any>(null);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingRetrieve, setLoadingRetrieve] = useState(false);

  const upload = async () => {
    if (!uploadText.trim()) return;
    setLoadingUpload(true);
    try {
      const res = await fetch("http://localhost:5001/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: uploadText }),
      });
      const data = await res.json();
      setUploadResult(data);
      console.log("UPLOAD RESULT:", data);
    } catch (err) {
      console.error(err);
      setUploadResult({ error: "Upload failed" });
    } finally {
      setLoadingUpload(false);
    }
  };

  const retrieve = async () => {
    if (!query.trim()) return;
    setLoadingRetrieve(true);
    try {
      const res = await fetch("http://localhost:5001/api/retrieve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      setRagResult(data);
      console.log("RAG RESULT:", data);
    } catch (err) {
      console.error(err);
      setRagResult({ error: "Retrieve failed" });
    } finally {
      setLoadingRetrieve(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center">Test RAG Backend</h1>

      {/* Upload Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">1. Upload Text</h2>
        <textarea
          className="w-full h-40 p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Paste long text here..."
          value={uploadText}
          onChange={(e) => setUploadText(e.target.value)}
        />
        <button
          className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
          onClick={upload}
          disabled={loadingUpload}
        >
          {loadingUpload ? "Uploading..." : "Upload"}
        </button>
        {uploadResult && (
          <pre className="mt-3 p-3 bg-gray-100 rounded-md overflow-x-auto">
            {JSON.stringify(uploadResult, null, 2)}
          </pre>
        )}
      </section>

      {/* Retrieve Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">2. Ask a Question</h2>
        <input
          className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Ask something..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400"
          onClick={retrieve}
          disabled={loadingRetrieve}
        >
          {loadingRetrieve ? "Retrieving..." : "Retrieve"}
        </button>
        {ragResult && (
          <pre className="mt-3 p-3 bg-gray-100 rounded-md overflow-x-auto">
            {JSON.stringify(ragResult, null, 2)}
          </pre>
        )}
      </section>
    </div>
  );
}