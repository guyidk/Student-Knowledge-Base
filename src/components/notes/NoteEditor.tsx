import { Note } from "@prisma/client";

type NoteEditorProps = {
  note: Note;
};

function NoteEditor({ note }: NoteEditorProps) {
  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">
        {note.title}
      </h1>

      

      <p>{note.content}</p>
    </div>
  );
}

export default NoteEditor;