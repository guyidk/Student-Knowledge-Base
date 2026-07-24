"use client";

import { useTransition } from "react";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { deleteTag } from "@/actions/tagActions";

type Props = {
    id: number;
    name: string;
    noteCount: number;
    iconOnly?: boolean;
};

function DeleteTagButton({ id, name, noteCount, iconOnly = false }: Props) {
    const [pending, startTransition] = useTransition();

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button
                    variant="destructive"
                    size={iconOnly ? "icon" : "default"}
                >
                    {iconOnly ? ( <Trash2 className="h-4 w-4" /> ) : ( "Delete" )}
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Delete "{name}"?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        This tag is currently used by{" "}
                        <strong>{noteCount}</strong>{" "}
                        {noteCount === 1 ? "note" : "notes"}.

                        <br />
                        <br />

                        Deleting it will remove the tag from those notes,
                        but the notes themselves will remain.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel>
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        disabled={pending}
                        onClick={(e) => {
                            e.preventDefault();

                            startTransition(async () => {
                                await deleteTag(id);
                            });
                        }}
                    >
                        Delete
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default DeleteTagButton