import type { ReactElement } from "react";

interface SidebarItemProps {
    text: string;
    icon: ReactElement;
    active?: boolean;
    onClick?: () => void;
}

const SidebarItem = ({ text, icon, active, onClick }: SidebarItemProps) => {
    return (
        <div
            onClick={onClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 cursor-pointer rounded-xl font-medium text-sm transition-all duration-150 group ${
                active
                    ? "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-semibold shadow-sm border border-purple-200/70 dark:border-purple-800/60"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
        >
            <div className={`transition-colors ${active ? "text-purple-600 dark:text-purple-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"}`}>
                {icon}
            </div>
            <span className="capitalize font-sans tracking-tight text-xs md:text-sm">{text}</span>
            {active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
            )}
        </div>
    );
};

export default SidebarItem;
