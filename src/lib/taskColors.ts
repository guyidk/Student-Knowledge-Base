import {
    TaskPriority,
    TaskStatus,
} from "@prisma/client";

export function getPriorityColor(priority: TaskPriority) {
    switch (priority) {
        case "LOW":
            return "bg-green-500/10 text-green-600 border-green-500/30";

        case "MEDIUM":
            return "bg-yellow-500/10 text-yellow-600 border-yellow-500/30";

        case "HIGH":
            return "bg-orange-500/10 text-orange-600 border-orange-500/30";

        case "CRITICAL":
            return "bg-red-500/10 text-red-600 border-red-500/30";
    }
}

export function getStatusColor(status: TaskStatus) {
    switch (status) {
        case "TODO":
            return "bg-zinc-100 text-zinc-800 border-zinc-200 dark:bg-zinc-900/30 dark:text-zinc-300 dark:border-zinc-800";

        case "IN_PROGRESS":
            return "bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800";

        case "DONE":
            return "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800";
    }
}