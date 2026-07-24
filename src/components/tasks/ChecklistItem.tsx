"use client";

import { toggleChecklistItem } from "@/actions/taskActions";
import { Checkbox } from "@/components/ui/checkbox";
import { useTransition } from "react";

type Props = {
    id: number;
    text: string;
    completed: boolean;
};

export default function ChecklistItem({
    id,
    text,
    completed,
}: Props) {
    const [pending, startTransition] = useTransition();

    return (
        <div className="flex items-center gap-3 rounded-lg border p-3">
            <Checkbox
                checked={completed}
                disabled={pending}
                onCheckedChange={(checked) => {
                    startTransition(() => {
                        toggleChecklistItem(
                            id,
                            checked === true
                        );
                    });
                }}
            />

            <span
                className={
                    completed
                        ? "line-through text-muted-foreground"
                        : ""
                }
            >
                {text}
            </span>
        </div>
    );
}