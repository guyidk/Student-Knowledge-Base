"use client";

import { deleteNote } from "@/actions/noteActions";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "../ui/alert-dialog";

type Props = {
    id: number;
    title: string;
    iconOnly?: boolean;
};

export default function DeleteNoteButton({
    id,
    title,
    iconOnly = false,
}: Props) {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="destructive"
                    size={iconOnly ? "icon" : "default"}
                >
                    {iconOnly ? (
                        <Trash2 className="h-4 w-4" />
                    ) : (
                        "Delete Note"
                    )}
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Delete "{title}"?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>
                        Cancel
                    </AlertDialogCancel>

                    <form action={deleteNote.bind(null, id)}>
                        <AlertDialogAction asChild>
                            <Button
                                type="submit"
                                variant="destructive"
                            >
                                Delete
                            </Button>
                        </AlertDialogAction>
                    </form>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}