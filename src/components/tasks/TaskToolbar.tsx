"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, } from "next/navigation";
import { Search, Flag, ArrowUpDown, ListFilter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";


export default function TaskToolbar() {
    const router = useRouter();

    const searchParams = useSearchParams();

    const [search, setSearch] = useState(
        searchParams.get("search") ?? ""
    );

    function updateParam(
        name: string,
        value: string
    ) {
        const params = new URLSearchParams(
            searchParams
        );

        if (
            !value ||
            value === "ALL"
        ) {
            params.delete(name);
        } else {
            params.set(name, value);
        }

        params.set("page", "1");

        router.push(
            `/tasks?${params.toString()}`
        );
    }

    useEffect(() => {
        const timeout = setTimeout(() => {
            updateParam(
                "search",
                search
            );
        }, 300);

        return () =>
            clearTimeout(timeout);
    }, [search]);

    return (
        <div className="mb-3 rounded-xl border bg-card p-2 shadow-sm">

            <div className="flex flex-wrap items-center gap-4">

                {/* Search */}

                <div className="relative w-80">

                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        value={search}
                        placeholder="Search tasks..."
                        className="pl-10"
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                {/* Status */}

                <div className="flex items-center gap-2">

                    <ListFilter className="h-4 w-4 text-muted-foreground" />

                    <Select
                        defaultValue={
                            searchParams.get("status") ??
                            "ALL"
                        }
                        onValueChange={(value) =>
                            updateParam(
                                "status",
                                value
                            )
                        }
                    >

                        <SelectTrigger className="w-44">

                            <SelectValue />

                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="ALL">
                                All Statuses
                            </SelectItem>

                            <SelectItem value="TODO">
                                Todo
                            </SelectItem>

                            <SelectItem value="IN_PROGRESS">
                                In Progress
                            </SelectItem>

                            <SelectItem value="DONE">
                                Done
                            </SelectItem>

                        </SelectContent>

                    </Select>

                </div>

                {/* Priority */}

                <div className="flex items-center gap-2">

                    <Flag className="h-4 w-4 text-muted-foreground" />

                    <Select
                        defaultValue={
                            searchParams.get("priority") ??
                            "ALL"
                        }
                        onValueChange={(value) =>
                            updateParam(
                                "priority",
                                value
                            )
                        }
                    >

                        <SelectTrigger className="w-44">

                            <SelectValue />

                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="ALL">
                                All Priorities
                            </SelectItem>

                            <SelectItem value="LOW">
                                Low
                            </SelectItem>

                            <SelectItem value="MEDIUM">
                                Medium
                            </SelectItem>

                            <SelectItem value="HIGH">
                                High
                            </SelectItem>

                            <SelectItem value="CRITICAL">
                                Critical
                            </SelectItem>

                        </SelectContent>

                    </Select>

                </div>

                {/* Sort */}

                <div className="flex items-center gap-2">

                    <ArrowUpDown className="h-4 w-4 text-muted-foreground" />

                    <Select
                        defaultValue={
                            searchParams.get("sort") ??
                            "created"
                        }
                        onValueChange={(value) =>
                            updateParam(
                                "sort",
                                value
                            )
                        }
                    >

                        <SelectTrigger className="w-44">

                            <SelectValue />

                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="created">
                                Created
                            </SelectItem>

                            <SelectItem value="updated">
                                Updated
                            </SelectItem>

                            <SelectItem value="due">
                                Due Date
                            </SelectItem>

                            <SelectItem value="priority">
                                Priority
                            </SelectItem>

                            <SelectItem value="title">
                                Title
                            </SelectItem>

                        </SelectContent>

                    </Select>

                </div>
            </div>

        </div>
    );
}