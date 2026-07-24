"use client";

import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { createNote, updateNote } from '@/actions/noteActions';
import { Note, Tag } from '@prisma/client';
import DeleteNoteButton from './DeleteNoteButton';
import { useState } from 'react';

type NoteWithTags = Note & {
    tags: Tag[];
};

type NoteFormProps = {
    note?: NoteWithTags;
};

function NoteForm({ note }: NoteFormProps) {
    const action = note ? updateNote.bind(null, note.id) : createNote;

    const [tags, setTags] = useState<string[]>(
        note?.tags.map((tag) => tag.name) ?? []
    );

    const [newTag, setNewTag] = useState("");
    const normalizeTag = (tag: string) => {
        return tag.trim().toLowerCase();
    };

    return (
        <form
            action={action}
            className="mx-auto flex h-full w-full max-w-4xl flex-col gap-6 p-8"
        >
            <Input
                name="title"
                placeholder="Title..."
                defaultValue={note?.title}
            />

            <div className="flex gap-2">
                <Input
                    placeholder="Add a tag..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key !== "Enter") return;

                        e.preventDefault();

                        const tag = normalizeTag(newTag);

                        if (!tag) return;

                        if (tags.includes(tag)) {
                            setNewTag("");
                            return;
                        }

                        setTags([...tags, tag]);

                        setNewTag("");
                    }}
                />

                <Button
                    type="button"
                    onClick={() => {
                        const tag = normalizeTag(newTag);

                        if (!tag) return;

                        if (tags.includes(tag)) {
                            setNewTag("");
                            return;
                        }

                        setTags([...tags, tag]);

                        setNewTag("");
                    }}
                >
                    Add
                </Button>
            </div>

            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <div
                        key={tag}
                        className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm"
                    >
                        <span>{tag}</span>

                        <button
                            type="button"
                            onClick={() =>
                                setTags(tags.filter((t) => t !== tag))
                            }
                            className="text-muted-foreground hover:text-red-500"
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>

            <Textarea
                name="content"
                placeholder="Write your note..."
                className="min-h-100"
                defaultValue={note?.content}
            />

            <div className="flex justify-between">
                {note && (
                    <DeleteNoteButton id={note.id} title={note.title} />
                )}

                {tags.map((tag) => (
                    <input
                        key={tag}
                        type="hidden"
                        name="tags"
                        value={tag}
                    />
                ))}

                <Button type="submit">
                    {note ? "Update Note" : "Create Note"}
                </Button>
            </div>
        </form>
    )
}

export default NoteForm