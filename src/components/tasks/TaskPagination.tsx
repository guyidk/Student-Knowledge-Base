"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

type Props = {
    total: number;
};

export default function TaskPagination({
    total,
}: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams);
    const page = Number(params.get("page") ?? 1);
    const pageSize = Number(params.get("pageSize") ?? 10);
    const pages = Math.ceil(total / pageSize);
    const newParams = new URLSearchParams(params);
    const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const end = Math.min(page * pageSize, total);

    return (
        <div className="mt-6 flex items-center justify-between">

            <div className="text-sm text-muted-foreground">
                Showing {start}-{end} of {total} tasks
            </div>

            <div className="flex items-center gap-4">

                <select
                    value={pageSize}
                    onChange={(e) => {
                        const params = new URLSearchParams(
                            searchParams
                        );

                        params.set(
                            "pageSize",
                            e.target.value
                        );

                        params.set(
                            "page",
                            "1"
                        );

                        router.push(
                            `/tasks?${params.toString()}`
                        );
                    }}
                    className="rounded-md border bg-background px-3 py-2"
                >
                    <option value="5">5 rows</option>
                    <option value="10">10 rows</option>
                    <option value="15">15 rows</option>
                    <option value="20">20 rows</option>
                </select>

                <Button
                    variant="outline"
                    disabled={page === 1}
                    onClick={() => {
                        const params = new URLSearchParams(
                            searchParams
                        );

                        params.set(
                            "page",
                            String(page - 1)
                        );

                        router.push(
                            `/tasks?${params.toString()}`
                        );
                    }}
                >
                    Previous
                </Button>

                <span className="text-sm font-medium">
                    Page {page} of {pages}
                </span>

                <Button
                    variant="outline"
                    disabled={page >= pages}
                    onClick={() => {
                        const params = new URLSearchParams(
                            searchParams
                        );

                        params.set(
                            "page",
                            String(page + 1)
                        );

                        router.push(
                            `/tasks?${params.toString()}`
                        );
                    }}
                >
                    Next
                </Button>

            </div>

        </div>
    );
}