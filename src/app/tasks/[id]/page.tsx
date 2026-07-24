import ChecklistItem from "@/components/tasks/ChecklistItem";
import DeleteTaskButton from "@/components/tasks/DeleteTaskButton";
import TaskBadge from "@/components/tasks/TaskBadge";
import TaskStatusBadge from "@/components/tasks/TaskStatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { getPriorityColor, getStatusColor } from "@/lib/taskColors";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export default async function TaskPage({ params }: Props) {
    const { id } = await params;

    const task = await prisma.task.findUnique({
        where: {
            id: Number(id),
        },
        include: {
            checklist: {
                orderBy: {
                    order: "asc",
                },
            },
            note: true,
        },
    });

    if (!task) {
        notFound();
    }

    const completed = task.checklist.filter((item) => item.completed).length;
    const percent = task.checklist.length === 0 ? 0 : Math.round(completed / task.checklist.length * 100);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = task.dueDate ? new Date(task.dueDate) : null;
    if (due) {
        due.setHours(0, 0, 0, 0);
    }

    const isToday = due?.getTime() === today.getTime();
    const isOverdue = due && due < today && task.status !== "DONE";

    return (
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col p-10">

            <div className="mb-6">

                <h1 className="text-4xl font-bold">
                    {task.title}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    Updated{" "}
                    {formatDistanceToNow(task.updatedAt, {
                        addSuffix: true,
                    })}
                </p>

            </div>

            <div className="mb-8">

                {/* Primary badges */}
                <div className="mb-3 flex flex-wrap items-center gap-2">

                    {isOverdue && (
                        <TaskBadge className="bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800">
                            Overdue
                        </TaskBadge>
                    )}

                    {isToday && !isOverdue && (
                        <TaskBadge className="border-yellow-500/30 bg-yellow-500/10 text-yellow-600">
                            Due Today
                        </TaskBadge>
                    )}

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

                {/* Secondary metadata */}
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">

                    {task.dueDate && (
                        <span>
                            Due{" "}
                            {new Date(task.dueDate).toLocaleDateString(undefined, {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </span>
                    )}

                    {task.dueDate && task.estimatedMinutes && (
                        <span>•</span>
                    )}

                    {task.estimatedMinutes && (
                        <span>
                            {task.estimatedMinutes} min estimate
                        </span>
                    )}

                </div>

            </div>

            <section className="mb-8">

                <h2 className="mb-3 text-xl font-semibold">
                    Description
                </h2>

                <div className="rounded-lg border p-5 whitespace-pre-wrap">
                    {task.description || "No description."}
                </div>

            </section>

            <section className="mb-8">

                <h2 className="mb-3 text-xl font-semibold">
                    Checklist
                </h2>

                <div className="rounded-lg border">

                    {task.checklist.length === 0 ? (

                        <div className="p-5 text-muted-foreground">
                            No checklist items.
                        </div>

                    ) : (

                        <div>

                            <section className="mb-2 rounded-lg border bg-card p-3 shadow-sm">

                                <div className="mb-2 flex items-center justify-between">

                                    <div>
                                        <h2 className="text-lg font-semibold">
                                            Progress
                                        </h2>

                                        <p className="text-sm text-muted-foreground">
                                            {completed} of {task.checklist.length} checklist items completed
                                        </p>
                                    </div>

                                    <div className="text-xl font-bold">
                                        {percent}%
                                    </div>

                                </div>

                                <div className="h-4 overflow-hidden rounded-full bg-secondary">

                                    <div
                                        className="h-full rounded-full bg-primary transition-all duration-500"
                                        style={{
                                            width: `${percent}%`,
                                        }}
                                    />

                                </div>

                            </section>

                            <div className="space-y-2">

                                {task.checklist.map((item) => (
                                    <ChecklistItem
                                        key={item.id}
                                        id={item.id}
                                        text={item.text}
                                        completed={item.completed}
                                    />
                                ))}
                            </div>

                        </div>

                    )}

                </div>

            </section>

            <section className="mb-10">

                <h2 className="mb-3 text-xl font-semibold">
                    Linked Note
                </h2>

                <div className="rounded-lg border p-5">

                    {task.note ? (

                        <Link
                            href={`/notes/${task.note.id}`}
                            className="font-medium hover:underline"
                        >
                            {task.note.title}
                        </Link>

                    ) : (

                        <p className="text-muted-foreground">
                            No linked note.
                        </p>

                    )}

                </div>

            </section>

            <div className="flex justify-end gap-3 border-t p-6">

                <DeleteTaskButton
                    id={task.id}
                    title={task.title}
                />

                <Button asChild>
                    <Link href={`/tasks/${task.id}/edit`}>
                        Edit
                    </Link>
                </Button>

            </div>

        </div>
    );
}