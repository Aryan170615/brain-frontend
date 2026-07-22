import { useState } from "react";
import CrossIcon from "../icons/CrossIcon";
import SparklesIcon from "../icons/SparklesIcon";
import { BACKEND_URL } from "../config";
import axios from "axios";

interface AiAssistantModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

export default function AiAssistantModal({ open, setOpen }: AiAssistantModalProps) {
    const [question, setQuestion] = useState("");
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai', text: string }>>([
        { sender: 'ai', text: "Hello! I'm your Second Brain AI Assistant. Ask me anything about your saved notes, tweets, or videos!" }
    ]);

    async function handleSend() {
        if (!question.trim() || loading) return;
        const q = question.trim();
        setQuestion("");
        setMessages(prev => [...prev, { sender: 'user', text: q }]);
        setLoading(true);

        try {
            const res = await axios.post(`${BACKEND_URL}/api/v1/ai/ask`, { question: q }, {
                headers: { "Authorization": localStorage.getItem("token") }
            });
            setMessages(prev => [...prev, { sender: 'ai', text: res.data.answer || "I parsed your request." }]);
        } catch (err) {
            console.error("AI Ask error", err);
            setMessages(prev => [...prev, { sender: 'ai', text: "Sorry, I encountered an error searching your brain. Please try again." }]);
        } finally {
            setLoading(false);
        }
    }

    if (!open) return null;

    const quickQueries = [
        "Summarize my saved YouTube videos",
        "What coding & React notes do I have?",
        "List all my twitter bookmarks",
        "Give me a synthesis of my Second Brain"
    ];

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-purple-200 dark:border-purple-900/50 w-full max-w-xl flex flex-col h-[580px] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                    <div className="flex items-center gap-3 font-bold text-lg">
                        <div className="p-1.5 rounded-lg bg-white/20">
                            <SparklesIcon size="md" />
                        </div>
                        Ask Second Brain AI
                    </div>
                    <button
                        onClick={() => setOpen(false)}
                        className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
                    >
                        <CrossIcon />
                    </button>
                </div>

                {/* Chat Messages Body */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-900/50">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                                    msg.sender === 'user'
                                        ? 'bg-purple-600 text-white rounded-br-none shadow-md shadow-purple-600/20'
                                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-700 shadow-sm'
                                }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="flex justify-start">
                            <div className="bg-white dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-none border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-slate-500 text-sm">
                                <SparklesIcon size="sm" />
                                <span className="animate-pulse">Thinking & querying your brain...</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Quick Prompts */}
                <div className="px-6 py-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2 overflow-x-auto text-xs">
                    {quickQueries.map((q, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                setQuestion(q);
                            }}
                            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-purple-200 dark:border-purple-800/40 transition"
                        >
                            ⚡ {q}
                        </button>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                    <input
                        type="text"
                        placeholder="Ask your brain anything..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                    />
                    <button
                        onClick={handleSend}
                        disabled={loading || !question.trim()}
                        className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-medium text-sm transition shadow-md shadow-purple-600/20 flex items-center gap-2"
                    >
                        <SparklesIcon size="sm" />
                        Ask
                    </button>
                </div>
            </div>
        </div>
    );
}
