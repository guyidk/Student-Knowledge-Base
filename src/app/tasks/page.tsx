import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import TaskTableRow from "@/components/tasks/TaskTableRow";
import TaskToolbar from "@/components/tasks/TaskToolbar";
import { Prisma, TaskPriority, TaskStatus, } from "@prisma/client";
import SortHeader from "@/components/tasks/SortHeader";
import TaskPagination from "@/components/tasks/TaskPagination";
import CreateTaskDialog from "@/components/tasks/CreateTaskDialog";

type Props = {
  searchParams: Promise<{
    search?: string;
    status?: string;
    priority?: string;
    sort?: string;
    direction?: string;
    page?: string;
    pageSize?: string;
  }>
};

export default async function TasksPage({ searchParams }: Props) {
  const { search, status, priority, sort, direction, page, pageSize } = await searchParams;

  const where: Prisma.TaskWhereInput = {};

  if (search) {
    where.OR = [
      {
        title: {
          contains: search,
        },
      },
      {
        description: {
          contains: search,
        },
      },
    ];
  }

  if (status) {
    where.status = status as TaskStatus;
  }

  if (priority) {
    where.priority = priority as TaskPriority;
  }

  const dir =
    direction === "asc"
      ? "asc"
      : "desc";

  let orderBy: Prisma.TaskOrderByWithRelationInput = {
    createdAt: "desc",
  };

  switch (sort) {

    case "title":
      orderBy = {
        title: dir,
      };
      break;

    case "priority":
      orderBy = {
        priority: dir,
      };
      break;

    case "status":
      orderBy = {
        status: dir,
      };
      break;

    case "updated":
      orderBy = {
        updatedAt: dir,
      };
      break;

    case "due":
      orderBy = {
        dueDate: dir,
      };
      break;

    case "created":
      orderBy = {
        createdAt: dir,
      };
      break;
  }

  const currentPage = Number(page ?? 1);
  const rowsPerPage = Number(pageSize ?? 10);
  const skip = (currentPage - 1) * rowsPerPage;
  const totalTasks = await prisma.task.count({
    where,
  });

  const notes = await prisma.note.findMany({
    orderBy: {
      title: "asc",
    },
  });

  const tasks = await prisma.task.findMany({
    where,

    include: {
      checklist: {
        orderBy: {
          order: "asc",
        },
      },
      note: true,
    },

    orderBy,

    skip,

    take: rowsPerPage,
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="mx-auto max-w-7xl p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            My Tasks
          </h1>

          <p className="mt-2 text-muted-foreground">
            Manage all your tasks in one place.
          </p>

        </div>

        <CreateTaskDialog notes={notes} />

      </div>

      <TaskToolbar />

      <div className="overflow-hidden rounded-xl border">

        <table className="w-full">

          <thead className="border-b bg-muted/40">

            <tr>

              <th className="w-12" />

              <th className="px-5 py-4 text-left">
                Progress
              </th>

              <th className="px-5 py-4 text-left">
                <SortHeader label="Task" field="title" />
              </th>

              <th className="px-5 py-4 text-left">
                <SortHeader label="Status" field="status" />
              </th>

              <th className="px-5 py-4 text-left">
                <SortHeader label="Priority" field="priority" />
              </th>

              <th className="px-5 py-4 text-left">
                <SortHeader label="Created" field="created" />
              </th>

              <th className="px-5 py-4 text-left">
                <SortHeader label="Due" field="due" />
              </th>

            </tr>

          </thead>

          <tbody>

            {tasks.map((task) => {

              const due = task.dueDate ? new Date(task.dueDate) : null;

              if (due) {
                due.setHours(0, 0, 0, 0);
              }

              const overdue = due && due < today && task.status !== "DONE";

              return (
                <TaskTableRow key={task.id} task={task} overdue={!!overdue} />
              );

            })}

          </tbody>

        </table>

      </div>

      <TaskPagination total={totalTasks} />

    </div>
  );
}