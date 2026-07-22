import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../config";
import Card from "../components/Card";
import BrainIcon from "../icons/BrainIcon";
import SearchIcon from "../icons/SearchIcon";

export function SharedBrain() {
    const { shareLink } = useParams();
    const [contents, setContents] = useState<any[]>([]);
    const [username, setUsername] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedType, setSelectedType] = useState("all");
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!shareLink) return;
        setLoading(true);
        axios.get(`${BACKEND_URL}/api/v1/brain/${shareLink}`)
            .then((res) => {
                setContents(res.data.content || []);
                setUsername(res.data.username || "User");
            })
            .catch((err) => {
                console.error("Fetch shared brain failed", err);
                setError(err.response?.data?.message || "Brain link invalid or expired.");
            })
            .finally(() => setLoading(false));
    }, [shareLink]);

    const filteredContents = contents.filter((item) => {
        const matchesType = selectedType === "all" || item.type?.toLowerCase() === selectedType.toLowerCase();

        const query = searchQuery.toLowerCase().trim();
        const matchesQuery = !query || (
            (item.title && item.title.toLowerCase().includes(query)) ||
            (item.link && item.link.toLowerCase().includes(query)) ||
            (item.tags && item.tags.some((t: string) => t.toLowerCase().includes(query)))
        );

        const matchesTag = !selectedTag || (item.tags && item.tags.includes(selectedTag));

        return matchesType && matchesQuery && matchesTag;
    });

    const types = [
        { id: "all", label: "All Notes" },
        { id: "youtube", label: "YouTube" },
        { id: "twitter", label: "Twitter" },
        { id: "document", label: "Documents" },
        { id: "link", label: "Links" },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"></div>
                    <p className="text-slate-400 font-medium">Loading Public Brain...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
                <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 max-w-md text-center space-y-4">
                    <div className="text-red-400 text-4xl">⚠️</div>
                    <h2 className="text-2xl font-bold">Brain Link Not Found</h2>
                    <p className="text-slate-400 text-sm">{error}</p>
                    <Link to="/" className="inline-block px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold text-sm transition">
                        Go to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-12">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-xl shadow-purple-600/30">
                            <BrainIcon />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-2xl md:text-3xl font-black">{username}'s Second Brain</h1>
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                                    Public Shared View
                                </span>
                            </div>
                            <p className="text-slate-400 text-sm mt-0.5">Explore curated knowledge, bookmarks, and insights.</p>
                        </div>
                    </div>

                    <Link to="/" className="self-start md:self-auto px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold transition">
                        Create Your Own Brain →
                    </Link>
                </div>

                {/* Search Bar & Type Selector */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full sm:w-80">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                            <SearchIcon size="sm" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search shared notes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                        {types.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setSelectedType(t.id)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                                    selectedType === t.id
                                        ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-600/30"
                                        : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Active Tag Filter Warning if selectedTag */}
                {selectedTag && (
                    <div className="flex items-center gap-2 text-xs text-purple-300 bg-purple-950/60 px-4 py-2 rounded-xl border border-purple-800/40 w-fit">
                        <span>Filtered by tag: <b>#{selectedTag}</b></span>
                        <button onClick={() => setSelectedTag(null)} className="hover:underline font-bold">Clear</button>
                    </div>
                )}

                {/* Notes Grid */}
                {filteredContents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredContents.map((item) => (
                            <Card
                                key={item._id}
                                id={item._id}
                                title={item.title}
                                link={item.link}
                                type={item.type}
                                tags={item.tags}
                                readOnly={true}
                                onTagClick={(tag) => setSelectedTag(tag)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-slate-850 rounded-2xl border border-slate-800 space-y-3">
                        <p className="text-slate-400 text-base">No notes found matching your filter criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
