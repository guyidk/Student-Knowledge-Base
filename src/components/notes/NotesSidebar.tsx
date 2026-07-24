import { Note, Prisma } from "@prisma/client";
import { Button } from "../ui/button";
import Link from "next/link";
import NotesList from "./NotesList";

type TagWithCount = Prisma.TagGetPayload<{
    include: {
        _count: {
            select: {
                notes: true;
            };
        };
    };
}>;

type NotesSidebarProps = {
    notes: Note[];
    tags: TagWithCount[];
};


function NotesSidebar({ notes, tags }: NotesSidebarProps) {
    return (
        <aside className="flex h-full w-80 flex-col border-r">
            <div className="border-b p-4">
                <Button asChild className="w-full">
                    <Link href="/notes/create">
                        + New Note
                    </Link>
                </Button>
            </div>

            <NotesList notes={notes} />

            <div className="border-t p-4">

                <h2 className="mb-3 text-sm font-semibold uppercase text-muted-foreground">
                    Tags
                </h2>

                <div className="mt-3 h-32 space-y-1 overflow-y-auto">

                    {tags.map((tag) => (
                        <Link
                            key={tag.id}
                            href={`/notes/tags/${tag.name}`}
                            className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-accent"
                        >
                            <span>
                                #{tag.name}
                            </span>

                            <span className="text-xs text-muted-foreground">
                                {tag._count.notes}
                            </span>
                        </Link>
                    ))}


                </div>
                <div className="mt-4 border-t pt-4">
                    <Button
                        asChild
                        variant="outline"
                        className="w-full"
                    >
                        <Link href="/notes/tags">
                            Manage Tags
                        </Link>
                    </Button>
                </div>

            </div>
        </aside>
    )
}

export default NotesSidebar