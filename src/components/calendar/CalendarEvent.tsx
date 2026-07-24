"use client";

import Link from "next/link";
import { Calendar, Clock, Flag } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import TaskBadge from "../tasks/TaskBadge";
import TaskStatusBadge from "../tasks/TaskStatusBadge";
import { getPriorityColor, getStatusColor } from "@/lib/taskColors";
import type { TaskPriority, TaskStatus } from "@prisma/client";

type Props = {
    task: {
        id: number;
        title: string;
        description: string | null;
        priority: TaskPriority;
        status: TaskStatus;
        dueDate: Date | null;
        estimatedMinutes: number | null;
    };
};

export default function CalendarEvent({
    task,
}: Props) {
    return (
        <Popover>

            <PopoverTrigger asChild>

                <button
                    className={`block w-full truncate rounded border px-2 py-1 text-left text-xs transition hover:shadow-sm ${getStatusColor(task.status)}`}
                >
                    {task.title}
                </button>

            </PopoverTrigger>

            <PopoverContent
                align="start"
                className="w-80"
            >

                <div className="space-y-4">

                    <div>

                        <h3 className="text-lg font-semibold">
                            {task.title}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground line-clamp-3">
                            {task.description || "No description"}
                        </p>

                    </div>

                    <div className="flex flex-wrap gap-2">

                        <TaskStatusBadge
                            id={task.id}
                            status={task.status}
                        />

                        <TaskBadge
                            className={getPriorityColor(task.priority)}
                        >
                            {task.priority.replace("_", " ")}
                        </TaskBadge>

                    </div>

                    <div className="space-y-2 text-sm">

                        {task.dueDate && (

                            <div className="flex items-center gap-2">

                                <Calendar className="h-4 w-4 text-muted-foreground" />

                                {task.dueDate.toLocaleDateString()}

                            </div>

                        )}

                        {task.estimatedMinutes && (

                            <div className="flex items-center gap-2">

                                <Clock className="h-4 w-4 text-muted-foreground" />

                                {task.estimatedMinutes} minutes

                            </div>

                        )}

                        <div className="flex items-center gap-2">

                            <Flag className="h-4 w-4 text-muted-foreground" />

                            {task.priority.replace("_", " ")}

                        </div>

                    </div>

                    <Link
                        href={`/tasks/${task.id}`}
                        className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                    >
                        Open Task
                    </Link>

                </div>

            </PopoverContent>

        </Popover>
    );
}