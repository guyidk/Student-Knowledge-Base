"use client";

import { Note } from "@prisma/client";
import { usePathname } from "next/navigation";
import DeleteNoteButton from "./DeleteNoteButton";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

type Props = {
    note: Note;
};

function NoteListItem({ note }: Props) {
    const pathname = usePathname();

    const active = pathname === `/notes/${note.id}`;

    return (
        <div
      className={`group flex items-center gap-2 rounded-xl transition ${
        active ? "bg-accent" : "hover:bg-accent"
      }`}
    >
      <Link
        href={`/notes/${note.id}`}
        className="flex-1 p-3"
      >
        <h3 className="font-medium">{note.title}</h3>

        <p className="text-xs text-muted-foreground">
          Updated{" "}
          {formatDistanceToNow(new Date(note.updatedAt), {
            addSuffix: true,
          })}
        </p>
      </Link>

      <div className="p-2 opacity-0 transition-opacity group-hover:opacity-100">
        <DeleteNoteButton
          id={note.id}
          title={note.title}
          iconOnly
        />
      </div>
    </div>
    )
}

export default NoteListItem