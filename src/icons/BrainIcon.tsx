import type { IconProps } from "./index";
import { iconSizeVariants } from "./index";

export default function BrainIcon({ size = "md" }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={iconSizeVariants[size] || "size-6"}
        >
            {/* Left Brain Hemisphere */}
            <path d="M9.5 2A2.5 2.5 0 0 0 7 4.5M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-2.5 2.5M9.5 2h-1M12 4.5A2.5 2.5 0 0 1 14.5 2h1A2.5 2.5 0 0 1 18 4.5M7 4.5A2.5 2.5 0 0 0 4.5 7M7 4.5v3M4.5 7A2.5 2.5 0 0 0 2 9.5v5A2.5 2.5 0 0 0 4.5 17M4.5 7h3M18 4.5A2.5 2.5 0 0 1 20.5 7M18 4.5v3M20.5 7A2.5 2.5 0 0 1 23 9.5v5a2.5 2.5 0 0 1-2.5 2.5M20.5 7h-3M4.5 17A2.5 2.5 0 0 0 7 19.5h2.5M4.5 17v-3M20.5 17A2.5 2.5 0 0 1 18 19.5h-2.5M20.5 17v-3" />
            <path d="M7 10.5h10M7 13.5h10" />
        </svg>
    );
}
