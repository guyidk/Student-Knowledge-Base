import NoteEditor from "@/components/notes/NoteEditor";
import NoteForm from "@/components/notes/NoteForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

async function EditNotePage({ params }: Props) {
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
        <NoteForm note={note} />
    )
}

export default EditNotePage