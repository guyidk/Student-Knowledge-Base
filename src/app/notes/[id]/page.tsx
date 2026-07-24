import DeleteNoteButton from "@/components/notes/DeleteNoteButton";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

async function NotePage({ params }: Props) {
    const { id } = await params;

    const note = await prisma.note.findUnique({
        where: {
            id: Number(id),
        },
        include: {
            tags: true,
        },
    });

    if (!note) {
        notFound();
    }

    return (
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col p-10">

            <div className="mb-2">
                <h1 className="text-3xl font-bold">
                    {note.title}
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    Updated{" "}
                    {formatDistanceToNow(new Date(note.updatedAt), {
                        addSuffix: true,
                    })}
                </p>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
                {note.tags.map((tag) => (
                    <Link
                        key={tag.id}
                        href={`/notes/tags/${tag.name}`}
                        className="rounded-full border px-3 py-1 text-sm font-medium transition hover:opacity-80"
                        style={{
                            backgroundColor: `${tag.color}20`,
                            borderColor: tag.color,
                            color: tag.color,
                        }}
                    >
                        {tag.name}
                    </Link>
                ))}
            </div>

            <div className="mb-8 border-b" />

            <article className="prose prose-neutral dark:prose-invert max-w-none whitespace-pre-wrap leading-8">
                {note.content}
            </article>

            <div className="mt-10 flex justify-end gap-3 border-t pt-6">

                {note && (
                    <DeleteNoteButton id={note.id} title={note.title} />
                )}


                <Button asChild>
                    <Link href={`/notes/${note.id}/edit`}>
                        Edit
                    </Link>
                </Button>

            </div>

        </div>
    )
}

export default NotePage