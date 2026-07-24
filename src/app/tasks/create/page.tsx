import TaskForm from "@/components/tasks/TaskForm";
import { prisma } from "@/lib/prisma";

async function CreateTaskPage() {
    const notes = await prisma.note.findMany({
        orderBy: {
            title: "asc",
        },
    });

    return (
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col p-10">

            <h1 className="mb-8 text-4xl font-bold">
                Create Task
            </h1>

            <TaskForm notes={notes} />

        </div>
    );
}

export default CreateTaskPage;