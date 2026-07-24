import Link from "next/link";

import { prisma } from "@/lib/prisma";
import CalendarView from "@/components/calendar/CalendarView";

import { Button } from "@/components/ui/button";

export default async function CalendarPage() {
    const tasks = await prisma.task.findMany({
        where: {
            dueDate: {
                not: null,
            },
        },
        select: {
            id: true,
            title: true,
            description: true,
            dueDate: true,
            priority: true,
            status: true,
            estimatedMinutes: true,
        },
        orderBy: {
            dueDate: "asc",
        },
    });

    return (
        <div className="mx-auto max-w-7xl p-8">

            <CalendarView tasks={tasks} />

        </div>
    );
}