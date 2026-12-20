"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "agent", text: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "agent", text: "Error reaching backend." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col h-screen">
      <h1 className="text-xl font-bold mb-4">Local Agentic AI Starter</h1>
      <div className="flex-1 overflow-y-auto space-y-3 border rounded p-4 mb-4 bg-zinc-50 dark:bg-zinc-900">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "user" ? (
              <div className="px-3 py-2 rounded-lg bg-blue-600 text-white max-w-[80%]">
                {m.text}
              </div>
            ) : (
              <div className="px-4 py-3 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 max-w-[90%] space-y-2 text-sm leading-relaxed">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => <h1 className="text-lg font-bold mt-2">{children}</h1>,
                    h2: ({ children }) => <h2 className="text-base font-bold mt-2">{children}</h2>,
                    h3: ({ children }) => <h3 className="text-sm font-bold mt-1">{children}</h3>,
                    ul: ({ children }) => <ul className="list-disc pl-5 space-y-1">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal pl-5 space-y-1">{children}</ol>,
                    code: ({ className, children }) => {
                      const isBlock = className?.includes("language-");
                      return isBlock ? (
                        <pre className="bg-zinc-950 text-zinc-100 p-3 rounded overflow-x-auto text-xs my-2">
                          <code>{children}</code>
                        </pre>
                      ) : (
                        <code className="bg-zinc-300 dark:bg-zinc-700 px-1 py-0.5 rounded text-xs font-mono">
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {m.text}
                </ReactMarkdown>
              </div>
            )}
          </div>
        ))}
        {loading && <p className="text-sm text-zinc-400">Agent thinking...</p>}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2 text-black dark:text-white"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your agent..."
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>
          Send
        </button>
      </form>
    </main>
  );
}
