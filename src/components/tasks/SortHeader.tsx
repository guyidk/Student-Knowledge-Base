"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Props = {
    label: string;
    field: string;
};

function SortHeader({ label, field }: Props) {
    const params = useSearchParams();
    const currentSort = params.get("sort");
    const descending = params.get("direction") === "desc";
    const nextDirection = currentSort === field && !descending ? "desc" : "asc";
    const newParams = new URLSearchParams(params);

    newParams.set("sort", field);
    newParams.set("direction", nextDirection);
    return (
        <Link
            href={`/tasks?${newParams.toString()}`}
            className="flex items-center gap-1 font-semibold hover:text-primary"
        >
            {label}

            {currentSort === field &&
                (descending ? (
                    <ChevronDown className="h-4 w-4" />
                ) : (
                    <ChevronUp className="h-4 w-4" />
                ))}
        </Link>
    )
}

export default SortHeader