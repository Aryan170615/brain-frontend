import { useState, useEffect } from "react";
import CrossIcon from "../icons/CrossIcon";
import Button from "./Button";
import CopyIcon from "../icons/CopyIcon";
import ShareIcon from "../icons/ShareIcon";
import { BACKEND_URL } from "../config";
import axios from "axios";

interface ShareBrainModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

export default function ShareBrainModal({ open, setOpen }: ShareBrainModalProps) {
    const [shareHash, setShareHash] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (open) {
            setLoading(true);
            axios.get(`${BACKEND_URL}/api/v1/brain/share-status`, {
                headers: { "Authorization": localStorage.getItem("token") }
            }).then((res) => {
                setShareHash(res.data.hash);
            }).catch((err) => {
                console.error("Share brain status error", err);
            }).finally(() => {
                setLoading(false);
            });
        }
    }, [open]);

    async function toggleShare(enable: boolean) {
        setLoading(true);
        try {
            const res = await axios.post(`${BACKEND_URL}/api/v1/brain/share`, { share: enable }, {
                headers: { "Authorization": localStorage.getItem("token") }
            });
            if (enable) {
                setShareHash(res.data.hash);
            } else {
                setShareHash(null);
            }
        } catch (err: any) {
            console.error("Toggle share failed", err);
            const msg = err.response?.data?.message || err.message || "Failed to update share settings.";
            alert(`Share error: ${msg}`);
        } finally {
            setLoading(false);
        }
    }

    const shareUrl = shareHash ? `${window.location.origin}/share/${shareHash}` : "";

    function copyToClipboard() {
        if (shareUrl) {
            navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        }
    }

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200 text-slate-100">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
                    <div className="flex items-center gap-3 text-lg font-bold">
                        <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30">
                            <ShareIcon size="md" />
                        </div>
                        Share Your Second Brain
                    </div>
                    <button
                        onClick={() => setOpen(false)}
                        className="text-slate-400 hover:text-slate-200 p-2 rounded-xl hover:bg-slate-800 transition"
                    >
                        <CrossIcon />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <p className="text-sm text-slate-300 leading-relaxed">
                        Share your curated collection of notes, links, and tweets with anyone. Anyone with this unique link can view your brain in read-only mode.
                    </p>

                    {loading ? (
                        <div className="flex justify-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                        </div>
                    ) : shareHash ? (
                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-wider text-purple-400">Your Shareable Link</label>
                            <div className="flex items-center gap-2 p-2.5 bg-slate-950 rounded-2xl border border-slate-800">
                                <input
                                    type="text"
                                    readOnly
                                    value={shareUrl}
                                    className="w-full bg-transparent px-3 text-sm text-purple-300 font-mono focus:outline-none"
                                />
                                <button
                                    onClick={copyToClipboard}
                                    className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all whitespace-nowrap ${
                                        copied
                                            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                                            : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-600/20"
                                    }`}
                                >
                                    <CopyIcon size="sm" />
                                    {copied ? "Copied!" : "Copy"}
                                </button>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    Link is active & live
                                </div>
                                <div className="flex items-center gap-3">
                                    <a
                                        href={shareUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs font-bold text-purple-400 hover:text-purple-300 hover:underline"
                                    >
                                        Open Shared Brain ↗
                                    </a>
                                    <button
                                        onClick={() => toggleShare(false)}
                                        className="text-red-400 hover:text-red-300 text-xs font-bold hover:underline"
                                    >
                                        Revoke Share Link
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-6 space-y-4 bg-slate-950/60 rounded-2xl border border-slate-800 p-6">
                            <p className="text-sm text-slate-300 font-medium">
                                Public sharing is currently <span className="text-purple-400 font-bold">OFF</span>.
                            </p>
                            <Button
                                variant="primary"
                                size="md"
                                text="Generate Public Link"
                                onClick={() => toggleShare(true)}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
