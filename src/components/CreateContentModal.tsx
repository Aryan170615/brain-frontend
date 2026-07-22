import { useState, useRef } from "react";
import CrossIcon from "../icons/CrossIcon";
import Button from "./Button";
import SparklesIcon from "../icons/SparklesIcon";
import YoutubeIcon from "../icons/YoutubeIcon";
import TwitterIcon from "../icons/TwitterIcon";
import DocumentIcon from "../icons/DocumentIcon";
import LinkIcon from "../icons/LinkIcon";
import { BACKEND_URL } from "../config";
import axios from "axios";

interface CreateContentModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    onSuccess?: () => void;
}

export default function CreateContentModal({ open, setOpen, onSuccess }: CreateContentModalProps) {
    const titleRef = useRef<HTMLInputElement | null>(null);
    const linkRef = useRef<HTMLInputElement | null>(null);
    const [tags, setTags] = useState<string>("");
    const [typeOfPost, setTypeOfPost] = useState<string>("youtube");
    const [loadingAi, setLoadingAi] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    async function handleAutoTag() {
        const title = titleRef.current?.value || "";
        const link = linkRef.current?.value || "";
        setLoadingAi(true);

        try {
            const res = await axios.post(`${BACKEND_URL}/api/v1/ai/auto-tag`, {
                title,
                link,
                type: typeOfPost
            }, {
                headers: { "Authorization": localStorage.getItem("token") }
            });

            if (res.data.tags && Array.isArray(res.data.tags)) {
                setTags(res.data.tags.join(", "));
            }
        } catch (err) {
            console.error("Auto tag failed", err);
        } finally {
            setLoadingAi(false);
        }
    }

    async function AddContent() {
        const title = titleRef.current?.value?.trim();
        const link = linkRef.current?.value?.trim();
        if (!title) {
            alert("Please enter a title for your note.");
            return;
        }

        const tagList = tags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean);

        setSubmitting(true);
        try {
            await axios.post(`${BACKEND_URL}/api/v1/content`, {
                title,
                link: link || "",
                type: typeOfPost,
                tags: tagList
            }, {
                headers: { "Authorization": localStorage.getItem("token") }
            });
            setOpen(false);
            setTags("");
            if (titleRef.current) titleRef.current.value = "";
            if (linkRef.current) linkRef.current.value = "";
            if (onSuccess) onSuccess();
        } catch (err) {
            console.error("Failed to add content", err);
            alert("Failed to create note.");
        } finally {
            setSubmitting(false);
        }
    }

    if (!open) return null;

    const types = [
        { id: 'youtube', label: 'YouTube', icon: <YoutubeIcon size="sm" /> },
        { id: 'twitter', label: 'Twitter', icon: <TwitterIcon size="sm" /> },
        { id: 'document', label: 'Document', icon: <DocumentIcon size="sm" /> },
        { id: "link", label: "Web Link", icon: <LinkIcon size="sm" /> },
    ];

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                    <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Add Content to Brain</h2>
                    <button
                        onClick={() => setOpen(false)}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                        <CrossIcon />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Note Title *</label>
                        <input
                            ref={titleRef}
                            type="text"
                            placeholder="e.g. React 19 Tutorial / Great Tech Tweet"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Link / URL (Optional)</label>
                        <input
                            ref={linkRef}
                            type="text"
                            placeholder="https://youtube.com/watch?v=... or https://x.com/..."
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Content Type</label>
                        <div className="grid grid-cols-2 gap-2">
                            {types.map((t) => (
                                <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => setTypeOfPost(t.id)}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                                        typeOfPost === t.id
                                            ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-600/20"
                                            : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                                    }`}
                                >
                                    {t.icon}
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Tags (comma separated)</label>
                            <button
                                type="button"
                                onClick={handleAutoTag}
                                disabled={loadingAi}
                                className="flex items-center gap-1 text-xs text-purple-600 dark:text-purple-400 font-semibold hover:underline"
                            >
                                <SparklesIcon size="sm" />
                                {loadingAi ? "Generating..." : "AI Auto-Tag"}
                            </button>
                        </div>
                        <input
                            type="text"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            placeholder="react, coding, tutorial"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                        />
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            Cancel
                        </button>
                        <Button
                            onClick={AddContent}
                            variant="primary"
                            size="md"
                            text={submitting ? "Adding..." : "Add Content"}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
