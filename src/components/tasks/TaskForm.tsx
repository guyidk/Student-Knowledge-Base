"use client";

import { createTask, updateTask } from "@/actions/taskActions";
import { Note, Prisma } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

type TaskWithChecklist = Prisma.TaskGetPayload<{
    include: {
        checklist: true;
    };
}>;

type Props = {
    task?: TaskWithChecklist;
    notes: Note[];
    onSuccess?: () => void;
};

function TaskForm({ task, notes, onSuccess }: Props) {
    async function action(formData: FormData) {
        if (task) {
            await updateTask(task.id, formData);
        } else {
            await createTask(formData);
        }

        onSuccess?.();
    }

    const [checklist, setChecklist] = useState<string[]>(
        task?.checklist
            ?.toSorted((a, b) => a.order - b.order)
            .map((item) => item.text) ?? []
    );

    const [newChecklistItem, setNewChecklistItem] = useState("");

    return (
        <form
            action={action}
            className="mx-auto flex w-full max-w-3xl flex-col gap-6"
        >
            <div>
                <label className="mb-2 block font-medium">
                    Title
                </label>

                <Input
                    name="title"
                    defaultValue={task?.title}
                    placeholder="Finish Database Assignment"
                />
            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Description
                </label>

                <Textarea
                    name="description"
                    defaultValue={task?.description ?? ""}
                    className="min-h-32"
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2">

                <div>
                    <label className="mb-2 block font-medium">
                        Priority
                    </label>

                    <select
                        name="priority"
                        defaultValue={task?.priority ?? "MEDIUM"}
                        className="w-full rounded-md border bg-background px-3 py-2"
                    >
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                        <option value="CRITICAL">Critical</option>
                    </select>
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Status
                    </label>

                    <select
                        name="status"
                        defaultValue={task?.status ?? "TODO"}
                        className="w-full rounded-md border bg-background px-3 py-2"
                    >
                        <option value="TODO">Todo</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="DONE">Done</option>
                    </select>
                </div>

            </div>

            <div className="grid gap-6 md:grid-cols-2">

                <div>
                    <label className="mb-2 block font-medium">
                        Due Date
                    </label>

                    <Input
                        type="date"
                        name="dueDate"
                        defaultValue={
                            task?.dueDate
                                ? new Date(task.dueDate)
                                    .toISOString()
                                    .split("T")[0]
                                : ""
                        }
                    />
                </div>

                <div>
                    <label className="mb-2 block font-medium">
                        Estimated Minutes
                    </label>

                    <Input
                        type="number"
                        name="estimatedMinutes"
                        defaultValue={task?.estimatedMinutes ?? ""}
                    />
                </div>

            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Linked Note
                </label>

                <select
                    name="noteId"
                    defaultValue={task?.noteId ?? ""}
                    className="w-full rounded-md border bg-background px-3 py-2"
                >
                    <option value="">
                        None
                    </option>

                    {notes.map((note) => (
                        <option
                            key={note.id}
                            value={note.id}
                        >
                            {note.title}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-4">

                <h2 className="text-lg font-semibold">
                    Checklist
                </h2>

                <div className="flex gap-2">

                    <Input
                        placeholder="Add checklist item..."
                        value={newChecklistItem}
                        onChange={(e) =>
                            setNewChecklistItem(e.target.value)
                        }
                        onKeyDown={(e) => {
                            if (e.key !== "Enter") return;

                            e.preventDefault();

                            const item = newChecklistItem.trim();

                            if (!item) return;

                            setChecklist([
                                ...checklist,
                                item,
                            ]);

                            setNewChecklistItem("");
                        }}
                    />

                    <Button
                        type="button"
                        onClick={() => {
                            const item = newChecklistItem.trim();

                            if (!item) return;

                            setChecklist([
                                ...checklist,
                                item,
                            ]);

                            setNewChecklistItem("");
                        }}
                    >
                        Add
                    </Button>

                </div>

                <div className="space-y-2">

                    {checklist.map((item) => (
                        <div
                            key={item}
                            className="flex items-center justify-between rounded-lg border px-4 py-3"
                        >

                            <span>
                                {item}
                            </span>

                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() =>
                                    setChecklist(
                                        checklist.filter(
                                            (i) => i !== item
                                        )
                                    )
                                }
                            >
                                ✕
                            </Button>

                        </div>
                    ))}

                </div>

            </div>

            {checklist.map((item) => (
                <input
                    key={item}
                    type="hidden"
                    name="checklist"
                    value={item}
                />
            ))}

            <Button type="submit">
                {task ? "Save Changes" : "Create Task"}
            </Button>
        </form>
    );
}

export default TaskForm;