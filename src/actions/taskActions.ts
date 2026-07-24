"use server";

import { prisma } from "@/lib/prisma";
import { TaskPriority, TaskStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createTask(formData: FormData) {
    const title = formData.get("title")?.toString().trim();
    const description = formData.get("description")?.toString().trim() || null;
    const priority = (formData.get("priority") as TaskPriority) ?? "MEDIUM";
    const status = (formData.get("status") as TaskStatus) ?? "TODO";
    const dueDateValue = formData.get("dueDate")?.toString();
    const dueDate = dueDateValue ? new Date(dueDateValue) : null;
    const estimatedMinutesValue = formData.get("estimatedMinutes")?.toString();
    const estimatedMinutes = estimatedMinutesValue ? Number(estimatedMinutesValue) : null;
    const noteIdValue = formData.get("noteId")?.toString();
    const noteId = noteIdValue ? Number(noteIdValue) : null;
    const checklist = formData.getAll("checklist") as string[];

    if (!title) {
        throw new Error("Title is required.");
    }

    const task = await prisma.task.create({
        data: {
            title,
            description,
            priority,
            status,
            dueDate,
            estimatedMinutes,
            noteId,

            checklist: {
                create: checklist.map((text, index) => ({
                    text,
                    order: index,
                })),
            },
        },
    });

    revalidatePath("/tasks");

    redirect(`/tasks/${task.id}`);
}

export async function updateTask(
    id: number,
    formData: FormData
) {
    const title = formData.get("title")?.toString().trim();
    const description = formData.get("description")?.toString().trim() || null;
    const priority = formData.get("priority") as TaskPriority;
    const status = formData.get("status") as TaskStatus;
    const dueDateValue = formData.get("dueDate")?.toString();
    const dueDate = dueDateValue ? new Date(dueDateValue) : null;
    const estimatedMinutesValue = formData.get("estimatedMinutes")?.toString();
    const estimatedMinutes = estimatedMinutesValue ? Number(estimatedMinutesValue) : null;
    const noteIdValue = formData.get("noteId")?.toString();
    const noteId = noteIdValue ? Number(noteIdValue) : null;
    const checklist = formData.getAll("checklist") as string[];

    if (!title) {
        throw new Error("Title is required.");
    }

    await prisma.task.update({
        where: {
            id,
        },
        data: {
            title,
            description,
            priority,
            status,
            dueDate,
            estimatedMinutes,
            noteId,

            checklist: {
                deleteMany: {},

                create: checklist.map((text, index) => ({
                    text,
                    order: index,
                })),
            },
        },
    });

    revalidatePath("/tasks");
    revalidatePath(`/tasks/${id}`);

    redirect(`/tasks/${id}`);
}

export async function deleteTask(id: number) {
    await prisma.task.delete({
        where: {
            id,
        },
    });

    revalidatePath("/tasks");

    redirect("/tasks");
}

export async function toggleChecklistItem(
    id: number,
    completed: boolean,
) {
    await prisma.taskChecklistItem.update({
        where: {
            id,
        },
        data: {
            completed,
        },
    });

    revalidatePath("/tasks");
}

export async function cycleTaskStatus(id: number) {
    const task = await prisma.task.findUnique({
        where: {
            id,
        },
        select: {
            status: true,
        },
    });

    if (!task) return;

    let nextStatus: TaskStatus;

    switch (task.status) {
        case "TODO":
            nextStatus = "IN_PROGRESS";
            break;

        case "IN_PROGRESS":
            nextStatus = "DONE";
            break;

        default:
            nextStatus = "TODO";
    }

    await prisma.task.update({
        where: {
            id,
        },
        data: {
            status: nextStatus,
        },
    });

    revalidatePath("/tasks");
    revalidatePath(`/tasks/${id}`);
}