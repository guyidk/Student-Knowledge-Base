"use client";

import { Note } from "@prisma/client";
import { useMemo, useState } from "react";
import NoteListItem from "./NoteListItem";
import { Input } from "../ui/input";

type Props = {
    notes: Note[];
};

function NotesList({ notes }: Props) {

    const [search, setSearch] = useState("");

    const filteredNotes = useMemo(() => {
        const query = search.toLowerCase().trim();

        if (!query) return notes;

        return notes.filter((note) =>
            note.title.toLowerCase().includes(query)
        );
    }, [notes, search]);


    return (
        <>
            <div className="space-y-4 border-b p-4">
                <Input
                    placeholder="Search notes..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-2">
                {filteredNotes.map((note) => (
                    <NoteListItem
                        key={note.id}
                        note={note}
                    />
                ))}

                {filteredNotes.length === 0 && (
                    <p className="p-4 text-center text-sm text-muted-foreground">
                        No notes found.
                    </p>
                )}
            </div>
        </>
    )
}

export default NotesList