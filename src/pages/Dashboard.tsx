import { useEffect, useState } from 'react';
import axios from 'axios';
import Button from '../components/Button';
import PlusIcon from '../icons/PlusIcon';
import ShareIcon from '../icons/ShareIcon';
import SparklesIcon from '../icons/SparklesIcon';
import SearchIcon from '../icons/SearchIcon';
import PaletteIcon from '../icons/PaletteIcon';
import Card from '../components/Card';
import CreateContentModal from '../components/CreateContentModal';
import ShareBrainModal from '../components/ShareBrainModal';
import AiAssistantModal from '../components/AiAssistantModal';
import Sidebar from '../components/Sidebar';
import { BACKEND_URL } from '../config';

type Theme = 'slate' | 'obsidian' | 'cyberpunk' | 'paper' | 'emerald' | 'cosmic';

export function Dashboard() {
    const [contents, setContents] = useState<any[]>([]);
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openShareModal, setOpenShareModal] = useState(false);
    const [openAiModal, setOpenAiModal] = useState(false);

    // Search, Filter & Theme States
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedType, setSelectedType] = useState("all");
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [theme, setTheme] = useState<Theme>(() => {
        return (localStorage.getItem("brain_theme") as Theme) || "slate";
    });
    const [showThemeMenu, setShowThemeMenu] = useState(false);

    function fetchContents() {
        const token = localStorage.getItem("token");
        if (!token) return;
        axios.get(`${BACKEND_URL}/api/v1/content`, {
            headers: { "Authorization": token }
        }).then((response) => {
            setContents(response.data.content || []);
        }).catch((err) => {
            console.error("Fetch content error", err);
        });
    }

    useEffect(() => {
        fetchContents();
    }, [openAddModal]);

    const changeTheme = (t: Theme) => {
        setTheme(t);
        localStorage.setItem("brain_theme", t);
        setShowThemeMenu(false);
    };

    // Extract all unique tags across all notes
    const allTags = Array.from(
        new Set(contents.flatMap((c) => c.tags || []))
    ).filter(Boolean);

    // Filtering Logic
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

    const themeStyles: Record<Theme, { bg: string, text: string, cardBorder: string, dark: boolean }> = {
        slate: {
            bg: "bg-[#f4f4f6]",
            text: "text-slate-800",
            cardBorder: "border-slate-200",
            dark: false
        },
        obsidian: {
            bg: "bg-slate-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),rgba(255,255,255,0))]",
            text: "text-slate-100",
            cardBorder: "border-slate-800",
            dark: true
        },
        cyberpunk: {
            bg: "bg-stone-950 bg-[linear-gradient(to_right,#1f192f_1px,transparent_1px),linear-gradient(to_bottom,#1f192f_1px,transparent_1px)] bg-[size:4rem_4rem]",
            text: "text-purple-100",
            cardBorder: "border-purple-900/50",
            dark: true
        },
        paper: {
            bg: "bg-[#f7f5f0]",
            text: "text-stone-800",
            cardBorder: "border-stone-300",
            dark: false
        },
        emerald: {
            bg: "bg-emerald-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.2),rgba(255,255,255,0))]",
            text: "text-emerald-50",
            cardBorder: "border-emerald-900/50",
            dark: true
        },
        cosmic: {
            bg: "bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950",
            text: "text-indigo-50",
            cardBorder: "border-indigo-900/50",
            dark: true
        }
    };

    const currentTheme = themeStyles[theme];

    return (
        <div className={`flex min-h-screen ${currentTheme.bg} ${currentTheme.dark ? 'dark' : ''} transition-colors duration-300`}>
            {/* Sidebar */}
            <Sidebar
                activeType={selectedType}
                setActiveType={setSelectedType}
                onOpenAiModal={() => setOpenAiModal(true)}
            />

            {/* Main Canvas Area */}
            <main className="flex-1 ml-72 p-6 md:p-10 relative">
                {/* Modals */}
                <CreateContentModal
                    open={openAddModal}
                    setOpen={setOpenAddModal}
                    onSuccess={fetchContents}
                />
                <ShareBrainModal
                    open={openShareModal}
                    setOpen={setOpenShareModal}
                />
                <AiAssistantModal
                    open={openAiModal}
                    setOpen={setOpenAiModal}
                />

                {/* Top Bar Navigation */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/60 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
                                {selectedType === 'all' ? 'All Notes' : `${selectedType.toUpperCase()} Notes`}
                            </h1>
                            <span className="px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs">
                                {filteredContents.length} {filteredContents.length === 1 ? 'item' : 'items'}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Welcome back, <span className="font-semibold">{localStorage.getItem('user') || 'User'}</span> 👋
                        </p>
                    </div>

                    {/* Controls & Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Search Bar */}
                        <div className="relative w-full sm:w-64">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                <SearchIcon size="sm" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search title, URL, tags..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 text-white rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                            />
                        </div>

                        {/* Theme Picker Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setShowThemeMenu(!showThemeMenu)}
                                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm flex items-center gap-2 text-xs font-semibold"
                                title="Change Background Option"
                            >
                                <PaletteIcon size="md" />
                                <span className="hidden sm:inline capitalize">{theme}</span>
                            </button>

                            {showThemeMenu && (
                                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 p-2 z-50 animate-in fade-in duration-150">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">Background Options</p>
                                    {(['slate', 'obsidian', 'cyberpunk', 'paper', 'emerald', 'cosmic'] as Theme[]).map((t) => (
                                        <button
                                            key={t}
                                            onClick={() => changeTheme(t)}
                                            className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition flex items-center justify-between ${
                                                theme === t
                                                    ? 'bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 font-bold'
                                                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                                            }`}
                                        >
                                            {t}
                                            {theme === t && <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Ask AI Assistant */}
                        <button
                            onClick={() => setOpenAiModal(true)}
                            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium text-xs shadow-md shadow-purple-600/20 flex items-center gap-1.5 transition"
                        >
                            <SparklesIcon size="sm" />
                            <span className="hidden sm:inline">Ask AI</span>
                        </button>

                        {/* Share Brain */}
                        <Button
                            variant="secondary"
                            text="Share Brain"
                            size="md"
                            startIcon={<ShareIcon size="md" />}
                            onClick={() => setOpenShareModal(true)}
                        />

                        {/* Add Content */}
                        <Button
                            variant="primary"
                            text="Add Content"
                            size="md"
                            startIcon={<PlusIcon size="md" />}
                            onClick={() => setOpenAddModal(true)}
                        />
                    </div>
                </div>

                {/* AI Tags Toolbar */}
                {allTags.length > 0 && (
                    <div className="pt-4 flex items-center gap-2 overflow-x-auto pb-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Filter Tags:</span>
                        <button
                            onClick={() => setSelectedTag(null)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                                selectedTag === null
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                            }`}
                        >
                            All Tags
                        </button>
                        {allTags.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                                className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                                    selectedTag === tag
                                        ? "bg-purple-600 text-white border-purple-600 shadow-sm"
                                        : "bg-white/80 dark:bg-slate-800/80 text-purple-700 dark:text-purple-300 border-purple-200/60 dark:border-purple-800/40 hover:bg-purple-50"
                                }`}
                            >
                                #{tag}
                            </button>
                        ))}
                    </div>
                )}

                {/* Content Cards Grid */}
                <div className="pt-6">
                    {filteredContents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                            {filteredContents.map(({ _id, type, link, title, tags }) => (
                                <Card
                                    key={_id}
                                    id={_id}
                                    title={title}
                                    link={link}
                                    type={type}
                                    tags={tags}
                                    onDeleteSuccess={fetchContents}
                                    onTagClick={(t) => setSelectedTag(t)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white/40 dark:bg-slate-800/40 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 space-y-4 max-w-lg mx-auto mt-8">
                            <div className="p-4 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 w-fit mx-auto">
                                <SparklesIcon size="lg" />
                            </div>
                            <h3 className="text-xl font-bold">No Notes Found</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 px-6">
                                {searchQuery || selectedTag || selectedType !== 'all'
                                    ? "Try adjusting your search query, type filter, or tag selection."
                                    : "Your second brain is empty! Click 'Add Content' to save your first link or note."}
                            </p>
                            <Button
                                variant="primary"
                                text="Add Your First Note"
                                size="md"
                                startIcon={<PlusIcon size="md" />}
                                onClick={() => setOpenAddModal(true)}
                            />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
