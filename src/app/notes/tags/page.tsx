import DeleteTagButton from "@/components/tags/DeleteTagButton";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

async function TagsPage() {
  const tags = await prisma.tag.findMany({
    include: {
      _count: {
        select: {
          notes: true,
        },
      },
    },
    orderBy: {
      notes: {
        _count: "desc",
      },
    },
  });


  return (
    <div className="mx-auto w-full max-w-5xl p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Manage Tags
        </h1>

        <Button asChild>
          <Link href="/notes/tags/create">
            + New Tag
          </Link>
        </Button>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <table className="w-full">
          <thead className="bg-muted">
            <tr className="text-left">
              <th className="p-4">Color</th>
              <th className="p-4">Name</th>
              <th className="p-4">Notes</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {tags.map((tag) => (
              <tr
                key={tag.id}
                className="border-t"
              >
                <td className="p-4">
                  <div
                    className="h-5 w-5 rounded-full border"
                    style={{
                      backgroundColor: `${tag.color}20`,
                      borderColor: tag.color,
                      color: tag.color,
                    }}
                  />
                </td>

                <td className="p-4">
                  #{tag.name}
                </td>

                <td className="p-4">
                  {tag._count.notes}
                </td>

                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                    >
                      <Link href={`/notes/tags/edit/${tag.id}`}>
                        Edit
                      </Link>
                    </Button>

                    <DeleteTagButton
                      id={tag.id}
                      name={tag.name}
                      noteCount={tag._count.notes}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TagsPage