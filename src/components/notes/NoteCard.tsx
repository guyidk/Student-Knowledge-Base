import { Note, Tag } from "@prisma/client";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

type NoteWithTags = Note & {
  tags: Tag[];
};

type Props = {
  note: NoteWithTags;
};

function NoteCard({ note }: Props) {
  return (
    <Link
      href={`/notes/${note.id}`}
      className="block rounded-xl border p-5 transition hover:bg-accent"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-xl font-semibold">
          {note.title}
        </h2>

        <span className="text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(note.updatedAt), {
            addSuffix: true,
          })}
        </span>
      </div>

      <p className="mt-3 line-clamp-3 text-muted-foreground">
        {note.content}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {note.tags.map((tag) => (
          <span
            key={tag.id}
            className={`rounded-full border px-2 py-1 text-xs`}
            style={{
              backgroundColor: `${tag.color}20`,
              borderColor: tag.color,
              color: tag.color,
            }}
          >
            {tag.name}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default NoteCard;