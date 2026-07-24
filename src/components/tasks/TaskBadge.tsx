import { cn } from "@/lib/utils";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export default function TaskBadge({
    children,
    className,
}: Props) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-300 ease-in-out",
                className
            )}
        >
            {children}
        </span>
    );
}