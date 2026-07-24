"use client";

import { useState } from "react";

import {  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import TaskForm from "./TaskForm";

import { Note } from "@prisma/client";

type Props = {
    notes: Note[];
};

export default function CreateTaskDialog({
    notes,
}: Props) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog
            open={open}
            onOpenChange={setOpen}
        >
            <DialogTrigger asChild>
                <Button>
                    + New Task
                </Button>
            </DialogTrigger>

            <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto">

                <DialogHeader>

                    <DialogTitle>
                        Create Task
                    </DialogTitle>

                </DialogHeader>

                <TaskForm
                    notes={notes}
                    onSuccess={() => setOpen(false)}
                />

            </DialogContent>
        </Dialog>
    );
}