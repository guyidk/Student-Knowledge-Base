import NoteCard from "@/components/notes/NoteCard";
import NoteListItem from "@/components/notes/NoteListItem";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Fragment } from "react/jsx-runtime";

type Props = {
    params: Promise<{
        name: string;
    }>;
};

export default async function TagPage({ params }: Props) {
    const { name } = await params;

    const tag = await prisma.tag.findUnique({
        where: {
            name,
        },
        include: {
            notes: {
                include: {
                    tags: true,
                },
                orderBy: {
                    updatedAt: "desc",
                },
            },
        },
    });

    if (!tag) {
        notFound();
    }

    return (
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col p-10">
            <h1 className="text-4xl font-bold">
                #{tag.name}
            </h1>

            <p className="mb-8 mt-2 text-muted-foreground">
                {tag.notes.length} note{tag.notes.length === 1 ? "" : "s"}
            </p>

            <div className="space-y-4">
                {tag.notes.map((note) => (
                    <Fragment key={note.id}>
                        <hr />
                        <NoteCard key={note.id} note={note} />
                    </Fragment>
                ))}
            </div>
        </div>
    );
}