import Link from "next/link";
import { Task } from "@prisma/client";
import { formatDistanceToNow } from "date-fns";

type Props = {
  task: Task;
};

function TaskCard({ task }: Props) {
  return (
    <Link
      href={`/tasks/${task.id}`}
      className="block rounded-lg border p-5 transition hover:bg-accent"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-lg font-semibold">
          {task.title}
        </h2>

        <span className="text-xs text-muted-foreground">
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
          {task.description}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>{task.status}</span>

        <span>
          Updated{" "}
          {formatDistanceToNow(task.updatedAt, {
            addSuffix: true,
          })}
        </span>
      </div>
    </Link>
  );
}

export default TaskCard;