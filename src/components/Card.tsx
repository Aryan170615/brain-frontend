import { useState } from "react";
import axios from "axios";
import DeleteIcon from "../icons/DeleteIcon";
import ShareIcon from "../icons/ShareIcon";
import SparklesIcon from "../icons/SparklesIcon";
import YoutubeIcon from "../icons/YoutubeIcon";
import TwitterIcon from "../icons/TwitterIcon";
import DocumentIcon from "../icons/DocumentIcon";
import LinkIcon from "../icons/LinkIcon";
import { BACKEND_URL } from "../config";

interface CardProps {
    id: string;
    title: string;
    link?: string;
    type: string;
    tags?: string[];
    readOnly?: boolean;
    onDeleteSuccess?: () => void;
    onTagClick?: (tag: string) => void;
}

export default function Card({ id, title, link = "", type, tags = [], readOnly = false, onDeleteSuccess, onTagClick }: CardProps) {
    const [summary, setSummary] = useState<string | null>(null);
    const [loadingSummary, setLoadingSummary] = useState(false);
    const [showSummary, setShowSummary] = useState(false);

    async function deleteNote() {
        if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
        try {
            await axios.delete(`${BACKEND_URL}/api/v1/content`, {
                data: { contentId: id },
                headers: { "Authorization": localStorage.getItem("token") }
            });
            if (onDeleteSuccess) {
                onDeleteSuccess();
            } else {
                window.location.reload();
            }
        } catch (err: any) {
            console.error(err);
            alert("Failed to delete note: " + (err.response?.data?.message || err.message));
        }
    }

    async function fetchSummary() {
        if (summary) {
            setShowSummary(!showSummary);
            return;
        }
        setLoadingSummary(true);
        setShowSummary(true);
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(`${BACKEND_URL}/api/v1/ai/summarize`, {
                title,
                link,
                type
            }, token ? { headers: { "Authorization": token } } : undefined);
            setSummary(res.data.summary || "No summary available.");
        } catch (err) {
            console.error("Summary error", err);
            setSummary("Could not generate summary.");
        } finally {
            setLoadingSummary(false);
        }
    }

    const renderTypeIcon = () => {
        switch (type.toLowerCase()) {
            case 'youtube': return <div className="text-red-500"><YoutubeIcon size="md" /></div>;
            case 'twitter': return <div className="text-sky-500"><TwitterIcon size="md" /></div>;
            case 'document': return <div className="text-amber-500"><DocumentIcon size="md" /></div>;
            default: return <div className="text-purple-500"><LinkIcon size="md" /></div>;
        }
    };

    const formatYoutubeEmbed = (url: string) => {
        if (!url) return "";
        let embedUrl = url;
        if (url.includes("watch?v=")) {
            embedUrl = url.replace("watch?v=", "embed/");
        } else if (url.includes("youtu.be/")) {
            embedUrl = url.replace("youtu.be/", "youtube.com/embed/");
        }
        return embedUrl;
    };

    return (
        <div className="group bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-[340px]">
            <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                        {renderTypeIcon()}
                        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base truncate" title={title}>
                            {title}
                        </h3>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-400">
                        <button
                            onClick={fetchSummary}
                            title="Generate AI Summary"
                            className="p-1.5 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/40 text-purple-600 dark:text-purple-400 transition"
                        >
                            <SparklesIcon size="sm" />
                        </button>

                        {link && (
                            <a
                                href={link}
                                target="_blank"
                                rel="noreferrer"
                                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 transition"
                                title="Open Link"
                            >
                                <ShareIcon size="sm" />
                            </a>
                        )}

                        {!readOnly && (
                            <button
                                onClick={deleteNote}
                                className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500 transition"
                                title="Delete Note"
                            >
                                <DeleteIcon />
                            </button>
                        )}
                    </div>
                </div>

                {/* AI Summary Banner */}
                {showSummary && (
                    <div className="mt-3 p-3 rounded-xl bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-800/50 text-xs text-purple-900 dark:text-purple-200 animate-in fade-in duration-200">
                        <div className="flex items-center gap-1 font-bold text-purple-700 dark:text-purple-300 mb-1">
                            <SparklesIcon size="sm" /> AI Key Insights:
                        </div>
                        {loadingSummary ? (
                            <p className="animate-pulse">Analyzing content...</p>
                        ) : (
                            <p>{summary}</p>
                        )}
                    </div>
                )}

                {/* Media Preview Content */}
                <div className="mt-3 flex-1 overflow-hidden">
                    {type.toLowerCase() === "youtube" && link && (
                        <div className="w-full h-36 rounded-xl overflow-hidden bg-slate-900 border border-slate-100 dark:border-slate-700">
                            <iframe
                                className="w-full h-full"
                                src={formatYoutubeEmbed(link)}
                                title={title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    )}

                    {type.toLowerCase() === "twitter" && link && (
                        <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200/60 dark:border-slate-700 text-xs font-mono break-all text-slate-600 dark:text-slate-400">
                            <span className="font-semibold text-sky-500">🐦 Twitter Bookmark</span>
                            <p className="mt-1 line-clamp-3 font-sans text-slate-700 dark:text-slate-300">{link}</p>
                        </div>
                    )}

                    {(type.toLowerCase() === "document" || type.toLowerCase() === "link" || !link) && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200/60 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
                            <p className="line-clamp-4 leading-relaxed font-sans">
                                {link ? `Saved web link: ${link}` : "Personal text note & document reference stored in Second Brain."}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Tags Footer */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap gap-1.5">
                {tags && tags.length > 0 ? (
                    tags.map((tag, idx) => (
                        <button
                            key={idx}
                            onClick={() => onTagClick && onTagClick(tag)}
                            className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 hover:bg-purple-100 text-[11px] font-medium border border-purple-100 dark:border-purple-800/40 transition"
                        >
                            #{tag}
                        </button>
                    ))
                ) : (
                    <span className="text-[11px] text-slate-400 italic">No tags</span>
                )}
            </div>
        </div>
    );
}
