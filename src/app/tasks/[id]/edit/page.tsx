import TaskForm from "@/components/tasks/TaskForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export default async function EditTaskPage({ params }: Props) {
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
        },
    });

    const notes = await prisma.note.findMany({
        orderBy: {
            title: "asc",
        },
    });

    if (!task) {
        notFound();
    }

    return (
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col p-10">

            <h1 className="mb-8 text-4xl font-bold">
                Edit Task
            </h1>

            <TaskForm task={task} notes={notes} />

        </div>
    );
}