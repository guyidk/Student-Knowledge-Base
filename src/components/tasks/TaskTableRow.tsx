"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import TaskStatusBadge from "./TaskStatusBadge";
import TaskBadge from "./TaskBadge";
import TaskProgressRing from "./TaskProgressRing";
import ChecklistItem from "./ChecklistItem";

import { getPriorityColor } from "@/lib/taskColors";
import { Button } from "../ui/button";
import {
  Prisma,
  TaskPriority,
  TaskStatus,
} from "@prisma/client";

type Props = {
    task: any;
    overdue: boolean;
};

export default function TaskTableRow({ task, overdue }: Props) {
    const [expanded, setExpanded] = useState(false);

    const completed = task.checklist.filter(
        (i: any) => i.completed
    ).length;

    const total = task.checklist.length;

    return (
        <>
            <motion.tr
                layout
                className="border-b transition hover:bg-muted/40"
            >
                <td className="w-12 px-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                            setExpanded(!expanded)
                        }
                    >
                        <motion.div
                            animate={{
                                rotate: expanded ? 90 : 0,
                            }}
                            transition={{
                                duration: 0.2,
                            }}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </motion.div>
                    </Button>
                </td>

                <td className="px-5 py-4">
                    <TaskProgressRing
                        completed={completed}
                        total={total}
                    />
                </td>

                <td className="px-5 py-4">
                    <Link
                        href={`/tasks/${task.id}`}
                        className="font-medium hover:underline"
                    >
                        {task.title}
                    </Link>
                </td>

                <td className="px-5 py-4">
                    <TaskStatusBadge
                        id={task.id}
                        status={task.status}
                    />
                </td>

                <td className="px-5 py-4">
                    <TaskBadge
                        className={getPriorityColor(task.priority)}
                    >
                        {task.priority.replace("_", " ")}
                    </TaskBadge>
                </td>

                <td className="px-5 py-4 text-sm text-muted-foreground">
                    {task.createdAt.toLocaleDateString()}
                </td>

                <td className="px-5 py-4">
                    {!task.dueDate ? (
                        <span className="text-muted-foreground">
                            —
                        </span>
                    ) : overdue ? (
                        <span className="font-medium text-red-500">
                            Overdue
                        </span>
                    ) : (
                        task.dueDate.toLocaleDateString()
                    )}
                </td>
            </motion.tr>

            <AnimatePresence initial={false}>
                {expanded && (
                    <tr>
                        <td />

                        <td colSpan={6} className="p-0">
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    height: 0,
                                }}
                                animate={{
                                    opacity: 1,
                                    height: "auto",
                                }}
                                exit={{
                                    opacity: 0,
                                    height: 0,
                                }}
                                transition={{
                                    duration: 0.22,
                                }}
                                className="overflow-hidden"
                            >
                                <div className="m-4 rounded-xl border bg-background p-6 shadow-sm">

                                    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">

                                        {/* LEFT COLUMN */}

                                        <section>

                                            <div className="mb-4 flex items-center justify-between">

                                                <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                                    Checklist
                                                </h3>

                                                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                                                    {completed}/{total}
                                                </span>

                                            </div>

                                            {task.checklist.length === 0 ? (

                                                <div className="rounded-lg border bg-muted/20 p-5 text-sm text-muted-foreground">
                                                    No checklist items.
                                                </div>

                                            ) : (

                                                <div className="space-y-2">

                                                    {task.checklist.map((item: any) => (

                                                        <ChecklistItem
                                                            key={item.id}
                                                            id={item.id}
                                                            completed={item.completed}
                                                            text={item.text}
                                                        />

                                                    ))}

                                                </div>

                                            )}

                                        </section>

                                        {/* RIGHT COLUMN */}

                                        <section className="space-y-6">

                                            {/* Description */}

                                            <div>

                                                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                                    Description
                                                </h3>

                                                <div className="rounded-lg border bg-muted/20 p-5">

                                                    <p className="whitespace-pre-wrap text-sm leading-7">

                                                        {task.description ||
                                                            "No description provided."}

                                                    </p>

                                                </div>

                                            </div>

                                            {/* Linked Note */}

                                            <div>

                                                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                                    Linked Note
                                                </h3>

                                                <div className="rounded-lg border bg-muted/20 p-5">

                                                    {task.note ? (

                                                        <Link
                                                            href={`/notes/${task.note.id}`}
                                                            className="group block"
                                                        >

                                                            <div className="font-medium transition group-hover:text-primary">

                                                                📄 {task.note.title}

                                                            </div>

                                                            <p className="mt-2 text-xs text-muted-foreground">
                                                                Click to open note
                                                            </p>

                                                        </Link>

                                                    ) : (

                                                        <p className="text-sm text-muted-foreground">
                                                            No linked note.
                                                        </p>

                                                    )}

                                                </div>

                                            </div>

                                        </section>

                                    </div>

                                </div>
                            </motion.div>
                        </td>
                    </tr>
                )}
            </AnimatePresence>
        </>
    );
}