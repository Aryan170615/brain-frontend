import { useNavigate } from "react-router-dom";
import BrainIcon from "../icons/BrainIcon";
import TwitterIcon from "../icons/TwitterIcon";
import YoutubeIcon from "../icons/YoutubeIcon";
import NotesIcon from "../icons/NotesIcon";
import DocumentIcon from "../icons/DocumentIcon";
import LinkIcon from "../icons/LinkIcon";
import SparklesIcon from "../icons/SparklesIcon";
import SidebarItem from "./SidebarItem";

interface SidebarProps {
    activeType?: string;
    setActiveType?: (type: string) => void;
    onOpenAiModal?: () => void;
}

const Sidebar = ({ activeType = "all", setActiveType, onOpenAiModal }: SidebarProps) => {
    const navigate = useNavigate();

    function goToSigninPage() {
        navigate("/signin");
    }
    function goToSignupPage() {
        navigate("/signup");
    }
    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/signin");
    }

    const navItems = [
        { id: "all", text: "All Notes", icon: <NotesIcon /> },
        { id: "twitter", text: "Twitter", icon: <TwitterIcon size="md" /> },
        { id: "youtube", text: "YouTube", icon: <YoutubeIcon size="md" /> },
        { id: "document", text: "Documents", icon: <DocumentIcon size="md" /> },
        { id: "link", text: "Web Links", icon: <LinkIcon size="md" /> },
    ];

    return (
        <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-5 z-40 text-slate-800 dark:text-slate-200">
            <div className="space-y-6">
                {/* Logo & Brand Header */}
                <div
                    onClick={() => setActiveType && setActiveType("all")}
                    className="flex items-center gap-3 cursor-pointer group px-2 py-1"
                >
                    <div className="p-2 rounded-xl bg-purple-600 text-white shadow-md shadow-purple-600/20 group-hover:scale-105 transition">
                        <BrainIcon />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                            Second Brain
                        </h1>
                        <p className="text-[10px] font-semibold tracking-wider text-purple-600 dark:text-purple-400 uppercase">Knowledge Hub</p>
                    </div>
                </div>

                {/* AI Assistant Button */}
                {onOpenAiModal && (
                    <button
                        onClick={onOpenAiModal}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/50 dark:hover:bg-purple-900/60 border border-purple-200/80 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 font-semibold text-xs transition shadow-sm group"
                    >
                        <span className="flex items-center gap-2">
                            <SparklesIcon size="sm" />
                            Ask AI Assistant
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-600 text-white group-hover:scale-105 transition">
                            AI
                        </span>
                    </button>
                )}

                {/* Navigation Items */}
                <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 mb-2">Filter By Type</p>
                    {navItems.map((item) => (
                        <SidebarItem
                            key={item.id}
                            text={item.text}
                            icon={item.icon}
                            active={activeType === item.id}
                            onClick={() => setActiveType && setActiveType(item.id)}
                        />
                    ))}
                </div>
            </div>

            {/* User Account Footer */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                {localStorage.getItem('token') ? (
                    <div className="space-y-2">
                        <div className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-2.5 truncate">
                                <div className="w-7 h-7 rounded-lg bg-purple-600 text-white font-bold flex items-center justify-center text-xs shadow-sm">
                                    {(localStorage.getItem('user') || 'U')[0].toUpperCase()}
                                </div>
                                <div className="truncate">
                                    <p className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Account</p>
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                                        {localStorage.getItem('user') || 'User'}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            className="w-full py-2 rounded-xl bg-slate-200/70 hover:bg-slate-300/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex gap-2">
                        <button
                            onClick={goToSigninPage}
                            className="flex-1 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs transition"
                        >
                            Login
                        </button>
                        <button
                            onClick={goToSignupPage}
                            className="flex-1 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition"
                        >
                            Signup
                        </button>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
