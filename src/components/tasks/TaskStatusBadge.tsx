"use client";

import { cycleTaskStatus } from "@/actions/taskActions";
import { TaskStatus } from "@prisma/client";
import { getStatusColor } from "@/lib/taskColors";
import TaskBadge from "./TaskBadge";
import { useTransition } from "react";

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

type Props = {
    id: number;
    status: TaskStatus;
};

export default function TaskStatusBadge({
    id,
    status,
}: Props) {
    const [pending, startTransition] = useTransition();

    return (
        <TooltipProvider>

            <Tooltip>

                <TooltipTrigger asChild>

                    <button
                        type="button"
                        disabled={pending}
                        onClick={() =>
                            startTransition(() => cycleTaskStatus(id))
                        }
                        className={`
                            transition-all duration-200
                            ${pending ? "scale-95 opacity-60" : "hover:scale-105 hover:shadow-md active:scale-95"}
                        `}
                    >
                        <TaskBadge className={getStatusColor(status)} >
                            <span
                                className={`cursor-pointer transition-all duration-300 ${pending ? "opacity-0" : "opacity-100"}`}
                            >
                                {status.replace("_", " ")}
                            </span>
                        </TaskBadge>
                    </button>

                </TooltipTrigger>

                <TooltipContent>
                    Click to change status
                </TooltipContent>

            </Tooltip>

        </TooltipProvider>
    );
}