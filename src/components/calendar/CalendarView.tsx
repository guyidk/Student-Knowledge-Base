"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import {
    addMonths,
    eachDayOfInterval,
    endOfMonth,
    endOfWeek,
    format,
    isSameDay,
    isSameMonth,
    startOfMonth,
    startOfWeek,
    subMonths,
} from "date-fns";

import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import CalendarEvent from "./CalendarEvent";
import { getStatusColor } from "@/lib/taskColors";

type Task = {
    id: number;
    title: string;
    description: string | null;
    priority: any;
    status: any;
    dueDate: Date | null;
    estimatedMinutes: number | null;
};

type Props = {
    tasks: Task[];
};

export default function CalendarView({
    tasks,
}: Props) {

    const [month, setMonth] = useState(new Date());

    const [selectedDate, setSelectedDate] = useState(new Date());

    const monthStart = startOfMonth(month);
    const monthEnd = endOfMonth(month);

    const calendarDays = eachDayOfInterval({
        start: startOfWeek(monthStart),
        end: endOfWeek(monthEnd),
    });

    const groupedTasks = useMemo(() => {

        const map = new Map<string, Task[]>();

        tasks.forEach((task) => {

            if (!task.dueDate) return;

            const key = format(task.dueDate, "yyyy-MM-dd");

            if (!map.has(key)) {
                map.set(key, []);
            }

            map.get(key)!.push(task);

        });

        return map;

    }, [tasks]);

    const selectedTasks =
        groupedTasks.get(
            format(selectedDate, "yyyy-MM-dd")
        ) ?? [];

    return (

        <div className="grid h-[90vh] grid-cols-[minmax(0,1fr)_300px] gap-3">

            {/* ====================== */}
            {/* CALENDAR */}
            {/* ====================== */}

            <Card className="flex flex-col">

                <CardContent className="flex flex-1 flex-col p-2">

                    <div className="mb-3 flex items-center justify-between">

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                                setMonth(subMonths(month, 1))
                            }
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>

                        <h2 className="text-2xl font-bold">
                            {format(month, "MMMM yyyy")}
                        </h2>

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                                setMonth(addMonths(month, 1))
                            }
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>

                    </div>

                    {/* Weekday names */}

                    <div className="mb-1 grid grid-cols-7 gap-1">

                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (

                            <div
                                key={day}
                                className="text-center text-xs font-semibold text-muted-foreground"
                            >
                                {day}
                            </div>

                        ))}

                    </div>

                    {/* Calendar */}

                    <div className="grid flex-1 grid-cols-7 gap-1">

                        {calendarDays.map(day => {

                            const key = format(day, "yyyy-MM-dd");

                            const events =
                                groupedTasks.get(key) ?? [];

                            return (

                                <div
                                    key={key}
                                    onClick={() =>
                                        setSelectedDate(day)
                                    }
                                    className={`h-23 cursor-pointer rounded-md border p-1 transition

                                    ${isSameMonth(day, month)
                                            ? "bg-background"
                                            : "bg-muted/20 text-muted-foreground"
                                        }

                                    ${isSameDay(day, selectedDate)
                                            ? "ring-2 ring-primary"
                                            : ""
                                        }`}
                                >

                                    <div
                                        className={`mb-1 flex h-6 w-6 items-center justify-center rounded-full text-xs

                                        ${isSameDay(day, new Date())
                                                ? "bg-primary text-primary-foreground"
                                                : ""
                                            }`}
                                    >

                                        {format(day, "d")}

                                    </div>

                                    <div className="space-y-1">

                                        {events
                                            .slice(0, 2)
                                            .map(task => (

                                                <CalendarEvent
                                                    key={task.id}
                                                    task={task}
                                                />

                                            ))}

                                        {events.length > 2 && (

                                            <div className="px-1 text-[10px] text-muted-foreground">

                                                +{events.length - 2} more

                                            </div>

                                        )}

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                </CardContent>

            </Card>

            {/* ====================== */}
            {/* SIDEBAR */}
            {/* ====================== */}

            <Card className="flex flex-col">

                <CardContent className="max-h-full overflow-y-auto p-5">

                    <h2 className="text-lg font-semibold">

                        {format(
                            selectedDate,
                            "EEEE, MMMM d"
                        )}

                    </h2>

                    <p className="mb-5 text-sm text-muted-foreground">

                        {selectedTasks.length} task
                        {selectedTasks.length !== 1 && "s"}

                    </p>

                    <div className="space-y-3">

                        {selectedTasks.length === 0 && (

                            <div className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">

                                No tasks due this day.

                            </div>

                        )}

                        {selectedTasks.map((task) => (

                            <Link
                                key={task.id}
                                href={`/tasks/${task.id}`}
                                className={`block rounded-lg border p-3 transition hover:shadow-md ${getStatusColor(task.status)}`}
                            >

                                <div className="flex items-center justify-between">

                                    <div className="font-medium truncate">
                                        {task.title}
                                    </div>

                                    <div className="text-[10px] font-semibold uppercase opacity-80">
                                        {task.status.replace("_", " ")}
                                    </div>

                                </div>

                                <div className="mt-2 text-xs opacity-80">

                                    {task.dueDate
                                        ? format(task.dueDate, "h:mm a")
                                        : "No due date"}

                                </div>

                            </Link>

                        ))}

                    </div>

                </CardContent>

            </Card>

        </div>

    );
}